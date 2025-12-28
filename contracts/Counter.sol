// contracts/Counter.sol
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28; // 确保版本号与 hardhat.config.ts 中的一致

contract Counter {
    // 状态变量：会永久存储在区块链上
    // public 关键字会自动生成一个同名的 getter 函数：counter.count()
    uint256 public count;

    // 事件：前端可以监听这个信号来更新 UI，比轮询查询更高效
    event CountUpdated(uint256 newCount, address triggeredBy);

    // 构造函数：只在部署时执行一次
    constructor(uint256 _initialCount) {
        count = _initialCount;
    }

    // 写操作：需要消耗 Gas
    function increment() public {
        count += 1;
        // 触发事件
        emit CountUpdated(count, msg.sender);
    }

    // 带参数的写操作
    function setCount(uint256 _newCount) public {
        count = _newCount;
        emit CountUpdated(count, msg.sender);
    }
}
