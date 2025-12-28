// contracts/FoundToken.sol
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title FoundToken
 * @dev ERC20 代币合约，用于 FoundMe 平台的生态代币。
 * @notice 该代币继承了 OpenZeppelin 的标准实现，安全可靠。
 */
contract FoundToken is ERC20, Ownable {
    /**
     * @dev 构造函数：在部署合约时执行一次
     * @param initialSupply 初始供应量（单位：个，无需预乘精度）
     *
     * 初始化逻辑：
     * 1. 设置代币名称为 "Found Token"，符号为 "FOUND"
     * 2. 将合约部署者 (msg.sender) 设置为 Owner
     * 3. 给 Owner 初始铸造 initialSupply 数量的代币
     */
    constructor(
        uint256 initialSupply
    ) ERC20("Found Token", "FOUND") Ownable(msg.sender) {
        // decimals() 默认为 18，所以这里乘以 10^18
        _mint(msg.sender, initialSupply * 10 ** decimals());
    }

    /**
     * @notice 铸造新代币（增发）
     * @dev 只有合约拥有者 (Owner) 才有权限调用此函数
     * @param to 接收代币的地址
     * @param amount 铸造的数量（注意：这里需要传入包含精度的数值，即 wei 单位）
     */
    function mint(address to, uint256 amount) public onlyOwner {
        _mint(to, amount);
    }
}
