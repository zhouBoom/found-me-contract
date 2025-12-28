// contract/FoundMe.sol
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract FoundMe is Ownable {
    IERC20 public foundToken;
    // 结构体
    struct FoundProject {
        string name;
        uint256 amount;
        string description;
        uint256 received;
        bool exists;
    }
    struct FoundRecord {
        uint256 amount;
        address founder;
    }

    // 映射
    FoundProject[] public foundProjects;
    mapping(uint256 => FoundRecord[]) public foundRecords;

    // 事件
    event FoundProjectCreated(string name, uint256 amount, string description);

    // 构造函数
    constructor(address FoundTokenAddress) Ownable(msg.sender) {
        foundToken = IERC20(FoundTokenAddress);
    }

    /**
     * @notice 创建项目
     * @param name 项目名称
     * @param amount 项目金额
     * @param description 项目描述
     */

    function createFoundProject(
        string memory name,
        uint256 amount,
        string memory description
    ) public onlyOwner {
        require(amount > 0, "Amount must be greater than 0");
        foundProjects.push(
            FoundProject({
                name: name,
                amount: amount,
                description: description,
                received: 0,
                exists: true
            })
        );
        // emit event
        emit FoundProjectCreated(name, amount, description);
    }

    function getProjectCount() public view returns (uint256) {
        return foundProjects.length;
    }
}
