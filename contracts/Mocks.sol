// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;
// TEST ONLY mocks. Never deploy to mainnet.

contract MockERC20 {
    string public name = "Mock USDC";
    uint8 public decimals = 6;
    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;
    bool public returnFalse;
    address public reenterTarget;
    bytes public reenterData;
    bool public reenterArmed;

    function mint(address to, uint256 amt) external { balanceOf[to] += amt; }
    function setReturnFalse(bool v) external { returnFalse = v; }
    function armReenter(address t, bytes calldata d) external { reenterTarget = t; reenterData = d; reenterArmed = true; }

    function approve(address spender, uint256 amt) external returns (bool) {
        allowance[msg.sender][spender] = amt;
        return !returnFalse;
    }

    function transfer(address to, uint256 amt) external returns (bool) {
        if (returnFalse) return false;
        require(balanceOf[msg.sender] >= amt, "bal");
        balanceOf[msg.sender] -= amt;
        balanceOf[to] += amt;
        if (reenterArmed) {
            reenterArmed = false;
            (bool ok,) = reenterTarget.call(reenterData);
            require(!ok, "reentry succeeded");
        }
        return true;
    }

    function transferFrom(address from, address to, uint256 amt) external returns (bool) {
        require(balanceOf[from] >= amt, "bal");
        require(allowance[from][msg.sender] >= amt, "allow");
        allowance[from][msg.sender] -= amt;
        balanceOf[from] -= amt;
        balanceOf[to] += amt;
        return true;
    }
}

contract MockOrderlyVault {
    struct DepositInput { bytes32 accountId; bytes32 brokerHash; bytes32 tokenHash; uint128 tokenAmount; }
    struct VaultDelegate { bytes32 brokerHash; address delegateSigner; }
    address public token;
    uint256 public fee = 0.001 ether;
    mapping(bytes32 => uint256) public deposited; // accountId => amount
    mapping(address => address) public delegateOf; // account contract => delegate
    mapping(bytes32 => address) public delegateByBrokerAccount;

    constructor(address _token) { token = _token; }
    function setFee(uint256 f) external { fee = f; }

    function getDepositFee(address, DepositInput calldata) external view returns (uint256) { return fee; }

    function delegateSigner(VaultDelegate calldata data) external {
        delegateOf[msg.sender] = data.delegateSigner;
        delegateByBrokerAccount[keccak256(abi.encode(msg.sender, data.brokerHash))] = data.delegateSigner;
    }

    function deposit(DepositInput calldata input) external payable {
        require(msg.value >= fee, "fee");
        // accountId must belong to caller contract
        require(input.accountId == keccak256(abi.encode(msg.sender, input.brokerHash)), "accountId");
        MockERC20(token).transferFrom(msg.sender, address(this), input.tokenAmount);
        deposited[input.accountId] += input.tokenAmount;
    }
}

contract ReentrantReceiver {
    address public target;
    bytes public data;
    bool public armed;
    function arm(address t, bytes calldata d) external { target = t; data = d; armed = true; }
    receive() external payable {
        if (armed) {
            armed = false;
            (bool ok,) = target.call(data);
            require(!ok, "reentry succeeded");
        }
    }
}

/// @notice TEST ONLY stand-in for X Layer PQ precompiles (anvil fork does not
/// execute them). Returns 1 only for input tuples the harness registered after
/// verifying the real ML-DSA/SLH-DSA signature off-chain with noble post-quantum.
/// Unregistered (forged/tampered) inputs return 0, mirroring the real precompile.
contract MockPQVerifier {
    mapping(bytes32 => bool) public valid;
    function register(bytes calldata input) external { valid[keccak256(input)] = true; }
    fallback() external {
        uint256 r = valid[keccak256(msg.data)] ? 1 : 0;
        assembly { mstore(0, r) return(0, 32) }
    }
}
