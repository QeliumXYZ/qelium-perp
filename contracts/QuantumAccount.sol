// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

/// @title QELIUM Quantum Account
/// @notice Per-user account contract that owns the user's Orderly account.
///         Funds held here can only leave with a post-quantum signature:
///         ML-DSA-65 device key for daily actions, SLH-DSA root key for recovery.
///         No admin, no upgrade, no arbitrary call, no rescue function.
/// @dev PQ verification uses X Layer precompiles:
///      ML-DSA-65  0x786c617965720000000000000000000000000100  input pk(1952)||sig(3309)||message
///      SLH-DSA    0x786c617965720000000000000000000000000101  input pk(32)||message(32)||sig(7856)
///      Verifier addresses are immutable constructor args so local tests can
///      point at mocks / a fork; production factory must pass the precompiles.

interface IERC20 {
    function balanceOf(address) external view returns (uint256);
    function transfer(address, uint256) external returns (bool);
    function approve(address, uint256) external returns (bool);
}

interface IOrderlyVault {
    struct DepositInput {
        bytes32 accountId;
        bytes32 brokerHash;
        bytes32 tokenHash;
        uint128 tokenAmount;
    }
    struct VaultDelegate {
        bytes32 brokerHash;
        address delegateSigner;
    }
    function deposit(DepositInput calldata input) external payable;
    function getDepositFee(address account, DepositInput calldata input) external view returns (uint256);
    function delegateSigner(VaultDelegate calldata data) external;
}

contract QuantumAccount {
    // ---- immutable configuration ----
    address public immutable mlVerifier;
    address public immutable slhVerifier;
    address public immutable orderlyVault;
    bytes32 public immutable brokerHash;

    // ---- mutable owner state (PQ-gated only) ----
    bytes32 public devicePkHash; // keccak256 of ML-DSA-65 public key (1952 bytes)
    bytes32 public rootPk;       // SLH-DSA-SHA2-128s public key (32 bytes)
    address public delegate;     // Orderly delegate signer EOA; 0 until PQ sets it
    uint256 public nonce;

    uint256 private _lock;

    event DelegateSet(address indexed delegate, uint256 nonce);
    event DeviceRotated(bytes32 indexed newDevicePkHash, uint256 nonce);
    event RootRotated(bytes32 indexed newRootPk, uint256 nonce);
    event WithdrawnERC20(address indexed token, address indexed to, uint256 amount, uint256 nonce);
    event WithdrawnNative(address indexed to, uint256 amount, uint256 nonce);
    event DepositedToOrderly(address indexed token, bytes32 tokenHash, uint256 amount, uint256 fee, uint256 nonce);

    /// @notice Maximum signed-intent lifetime. The site signs 600s intents;
    ///         the cap stops a leaked/observed intent staying executable for
    ///         years if the nonce happens to remain unconsumed.
    uint256 public constant MAX_INTENT_TTL = 1 hours;

    error BadSignature();
    error BadPublicKey();
    error Expired();
    error ExpiryTooFar();
    error ZeroAddress();
    error InsufficientBalance();
    error TransferFailed();
    error Reentrant();
    error BadLength();
    error AmountTooLarge();
    error FeeTooHigh();

    modifier nonReentrant() {
        if (_lock != 0) revert Reentrant();
        _lock = 1;
        _;
        _lock = 0;
    }

    constructor(
        address _mlVerifier,
        address _slhVerifier,
        address _orderlyVault,
        bytes32 _brokerHash,
        bytes32 _devicePkHash,
        bytes32 _rootPk
    ) {
        if (_mlVerifier == address(0) || _slhVerifier == address(0) || _orderlyVault == address(0)) {
            revert ZeroAddress();
        }
        if (_devicePkHash == bytes32(0) || _rootPk == bytes32(0) || _brokerHash == bytes32(0)) {
            revert BadPublicKey();
        }
        mlVerifier = _mlVerifier;
        slhVerifier = _slhVerifier;
        orderlyVault = _orderlyVault;
        brokerHash = _brokerHash;
        devicePkHash = _devicePkHash;
        rootPk = _rootPk;
        // delegate intentionally left unset: only a PQ signature can set it,
        // so an account created by a third party cannot be pre-armed.
    }

    receive() external payable {}

    /// @notice Orderly accountId: keccak256(abi.encode(address, brokerHash)).
    ///         The address is ABI-padded to 32 bytes; packed encoding is wrong
    ///         (verified against a live Orderly testnet account_id).
    function accountId() public view returns (bytes32) {
        return keccak256(abi.encode(address(this), brokerHash));
    }

    // ---------------- PQ verification ----------------

    function _intentHash(bytes32 action, bytes memory params, uint256 expiry) internal view returns (bytes32) {
        return keccak256(
            abi.encode(
                "QELIUM_QUANTUM_ACCOUNT_V1",
                block.chainid,
                address(this),
                action,
                params,
                nonce,
                expiry
            )
        );
    }

    function _verifyML(bytes32 action, bytes memory params, uint256 expiry, bytes calldata pk, bytes calldata sig)
        internal
        view
    {
        if (block.timestamp > expiry) revert Expired();
        if (expiry > block.timestamp + MAX_INTENT_TTL) revert ExpiryTooFar();
        if (pk.length != 1952 || sig.length != 3309) revert BadLength();
        if (keccak256(pk) != devicePkHash) revert BadPublicKey();
        bytes32 message = _intentHash(action, params, expiry);
        (bool ok, bytes memory out) = mlVerifier.staticcall(abi.encodePacked(pk, sig, message));
        if (!ok || out.length != 32 || abi.decode(out, (uint256)) != 1) revert BadSignature();
    }

    function _verifyRoot(bytes32 action, bytes memory params, uint256 expiry, bytes calldata sig) internal view {
        if (block.timestamp > expiry) revert Expired();
        if (expiry > block.timestamp + MAX_INTENT_TTL) revert ExpiryTooFar();
        if (sig.length != 7856) revert BadLength();
        bytes32 message = _intentHash(action, params, expiry);
        (bool ok, bytes memory out) = slhVerifier.staticcall(abi.encodePacked(rootPk, message, sig));
        if (!ok || out.length != 32 || abi.decode(out, (uint256)) != 1) revert BadSignature();
    }

    // ---------------- delegate management ----------------

    /// @notice Set/rotate the Orderly delegate signer. ML-DSA device signature.
    function setDelegate(address newDelegate, uint256 expiry, bytes calldata pk, bytes calldata sig)
        external
        nonReentrant
    {
        if (newDelegate == address(0)) revert ZeroAddress();
        _verifyML("SET_DELEGATE", abi.encode(newDelegate), expiry, pk, sig);
        nonce++;
        delegate = newDelegate;
        IOrderlyVault(orderlyVault).delegateSigner(
            IOrderlyVault.VaultDelegate({brokerHash: brokerHash, delegateSigner: newDelegate})
        );
        emit DelegateSet(newDelegate, nonce);
    }

    /// @notice Set/rotate delegate with SLH-DSA root (recovery path).
    function setDelegateByRoot(address newDelegate, uint256 expiry, bytes calldata sig) external nonReentrant {
        if (newDelegate == address(0)) revert ZeroAddress();
        _verifyRoot("SET_DELEGATE", abi.encode(newDelegate), expiry, sig);
        nonce++;
        delegate = newDelegate;
        IOrderlyVault(orderlyVault).delegateSigner(
            IOrderlyVault.VaultDelegate({brokerHash: brokerHash, delegateSigner: newDelegate})
        );
        emit DelegateSet(newDelegate, nonce);
    }

    // ---------------- key rotation ----------------

    function rotateDevice(bytes32 newDevicePkHash, uint256 expiry, bytes calldata pk, bytes calldata sig) external nonReentrant {
        if (newDevicePkHash == bytes32(0)) revert BadPublicKey();
        _verifyML("ROTATE_DEVICE", abi.encode(newDevicePkHash), expiry, pk, sig);
        nonce++;
        devicePkHash = newDevicePkHash;
        emit DeviceRotated(newDevicePkHash, nonce);
    }

    /// @notice Root recovery: replace a lost/compromised device key.
    function rotateDeviceByRoot(bytes32 newDevicePkHash, uint256 expiry, bytes calldata sig) external nonReentrant {
        if (newDevicePkHash == bytes32(0)) revert BadPublicKey();
        _verifyRoot("ROTATE_DEVICE", abi.encode(newDevicePkHash), expiry, sig);
        nonce++;
        devicePkHash = newDevicePkHash;
        emit DeviceRotated(newDevicePkHash, nonce);
    }

    function rotateRoot(bytes32 newRootPk, uint256 expiry, bytes calldata sig) external nonReentrant {
        if (newRootPk == bytes32(0)) revert BadPublicKey();
        _verifyRoot("ROTATE_ROOT", abi.encode(newRootPk), expiry, sig);
        nonce++;
        rootPk = newRootPk;
        emit RootRotated(newRootPk, nonce);
    }

    // ---------------- funds out (PQ only) ----------------

    function withdrawERC20(
        address token,
        address to,
        uint256 amount,
        uint256 expiry,
        bytes calldata pk,
        bytes calldata sig
    ) external nonReentrant {
        if (to == address(0) || token == address(0)) revert ZeroAddress();
        _verifyML("WITHDRAW_ERC20", abi.encode(token, to, amount), expiry, pk, sig);
        if (IERC20(token).balanceOf(address(this)) < amount) revert InsufficientBalance();
        nonce++;
        _safeTransfer(token, to, amount);
        emit WithdrawnERC20(token, to, amount, nonce);
    }

    function withdrawNative(address to, uint256 amount, uint256 expiry, bytes calldata pk, bytes calldata sig)
        external
        nonReentrant
    {
        if (to == address(0)) revert ZeroAddress();
        _verifyML("WITHDRAW_NATIVE", abi.encode(to, amount), expiry, pk, sig);
        if (address(this).balance < amount) revert InsufficientBalance();
        nonce++;
        (bool ok,) = to.call{value: amount}("");
        if (!ok) revert TransferFailed();
        emit WithdrawnNative(to, amount, nonce);
    }

    // ---------------- deposit into own Orderly account (PQ only) ----------------

    /// @notice Move ERC20 held here into this contract's own Orderly account.
    ///         Destination is fixed (accountId of this contract); caller supplies
    ///         the native deposit fee as msg.value, excess is refunded to caller.
    function depositToOrderly(
        address token,
        bytes32 tokenHash,
        uint256 amount,
        uint256 maxFee,
        uint256 expiry,
        bytes calldata pk,
        bytes calldata sig
    ) external payable nonReentrant {
        if (token == address(0)) revert ZeroAddress();
        _verifyML("DEPOSIT_ORDERLY", abi.encode(token, tokenHash, amount, maxFee), expiry, pk, sig);
        if (amount > type(uint128).max) revert AmountTooLarge();
        if (IERC20(token).balanceOf(address(this)) < amount) revert InsufficientBalance();
        nonce++;

        IOrderlyVault.DepositInput memory input = IOrderlyVault.DepositInput({
            accountId: accountId(),
            brokerHash: brokerHash,
            tokenHash: tokenHash,
            tokenAmount: uint128(amount)
        });
        uint256 fee = IOrderlyVault(orderlyVault).getDepositFee(address(this), input);
        if (fee > maxFee) revert FeeTooHigh();
        if (msg.value < fee) revert InsufficientBalance();

        _safeApprove(token, orderlyVault, amount);
        IOrderlyVault(orderlyVault).deposit{value: fee}(input);
        _safeApprove(token, orderlyVault, 0);

        uint256 excess = msg.value - fee;
        if (excess > 0) {
            (bool ok,) = msg.sender.call{value: excess}("");
            if (!ok) revert TransferFailed();
        }
        emit DepositedToOrderly(token, tokenHash, amount, fee, nonce);
    }

    // ---------------- safe ERC20 helpers ----------------

    function _safeTransfer(address token, address to, uint256 amount) internal {
        (bool ok, bytes memory out) = token.call(abi.encodeWithSelector(IERC20.transfer.selector, to, amount));
        if (!ok || (out.length != 0 && !abi.decode(out, (bool)))) revert TransferFailed();
    }

    function _safeApprove(address token, address spender, uint256 amount) internal {
        (bool ok, bytes memory out) = token.call(abi.encodeWithSelector(IERC20.approve.selector, spender, amount));
        if (!ok || (out.length != 0 && !abi.decode(out, (bool)))) revert TransferFailed();
    }
}

contract QuantumAccountFactory {
    address public immutable mlVerifier;
    address public immutable slhVerifier;
    address public immutable orderlyVault;
    bytes32 public immutable brokerHash;

    event AccountCreated(address indexed account, bytes32 devicePkHash, bytes32 rootPk);

    constructor(address _mlVerifier, address _slhVerifier, address _orderlyVault, bytes32 _brokerHash) {
        require(_mlVerifier != address(0) && _slhVerifier != address(0) && _orderlyVault != address(0), "zero");
        require(_brokerHash != bytes32(0), "broker");
        mlVerifier = _mlVerifier;
        slhVerifier = _slhVerifier;
        orderlyVault = _orderlyVault;
        brokerHash = _brokerHash;
    }

    function createAccount(bytes32 devicePkHash, bytes32 rootPk, bytes32 salt) external returns (address account) {
        account = address(
            new QuantumAccount{salt: salt}(mlVerifier, slhVerifier, orderlyVault, brokerHash, devicePkHash, rootPk)
        );
        emit AccountCreated(account, devicePkHash, rootPk);
    }

    function predictAccount(bytes32 devicePkHash, bytes32 rootPk, bytes32 salt) external view returns (address) {
        bytes32 initHash = keccak256(
            abi.encodePacked(
                type(QuantumAccount).creationCode,
                abi.encode(mlVerifier, slhVerifier, orderlyVault, brokerHash, devicePkHash, rootPk)
            )
        );
        return address(uint160(uint256(keccak256(abi.encodePacked(bytes1(0xff), address(this), salt, initHash)))));
    }
}
