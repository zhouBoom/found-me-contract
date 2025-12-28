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

    /**
     * @notice 获取项目数量
     * @return 项目数量
     */
    function getProjectCount() public view returns (uint256) {
        return foundProjects.length;
    }

    /**
     * @notice 获取项目
     * @param index 项目索引
     * @return 项目详情
     */
    function getProject(
        uint256 index
    ) public view returns (FoundProject memory) {
        return foundProjects[index];
    }

    /**
     * @notice 获取捐款记录
     * @return 捐款记录
     */
    function getFoundRecord(
        uint256 projectId
    ) public view returns (FoundRecord[] memory) {
        return foundRecords[projectId];
    }

    /**
     * @notice 捐款
     * @param projectId 项目索引
     * @param amount 捐款金额
     */
    function found(uint256 projectId, uint256 amount) public {
        // 检查项目索引是否有效
        require(projectId < foundProjects.length, "Invalid project ID");
        // 检查捐款金额是否大于0
        require(amount > 0, "Amount must be greater than 0");
        // 检查项目是否存在
        require(foundProjects[projectId].exists, "Project does not exist");
        // 检查捐款金额是否超过项目目标
        require(
            foundProjects[projectId].received + amount <=
                foundProjects[projectId].amount,
            "Amount exceeds project goal"
        );
        // 更新项目捐款金额
        foundProjects[projectId].received += amount;
        // 添加捐款记录
        foundRecords[projectId].push(
            FoundRecord({amount: amount, founder: msg.sender})
        );
        // 转移捐款到合约
        foundToken.transferFrom(msg.sender, address(this), amount);
    }

    /**
     * @notice 分页获取项目列表
     * @param cursor 起始索引（从0开始）
     * @param limit 每页数量
     * @return projects 项目数组, nextCursor 下一页游标（如果查完了返回总长度）
     */
    function getProjects(
        uint256 cursor,
        uint256 limit
    ) public view returns (FoundProject[] memory projects, uint256 nextCursor) {
        uint256 total = foundProjects.length;

        // 边界检查
        if (cursor >= total) {
            return (new FoundProject[](0), total);
        }

        // 计算实际能返回的数量（防止溢出）
        uint256 remaining = total - cursor;
        uint256 size = limit < remaining ? limit : remaining;

        // 初始化返回数组
        projects = new FoundProject[](size);

        // 填充数据
        for (uint256 i = 0; i < size; i++) {
            projects[i] = foundProjects[cursor + i];
        }

        return (projects, cursor + size);
    }
}
