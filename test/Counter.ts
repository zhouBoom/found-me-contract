// test/Counter.ts
import { loadFixture } from "@nomicfoundation/hardhat-toolbox/network-helpers";
import { expect } from "chai";
import { ethers } from "hardhat";

describe("Counter Contract", function () {
  // Fixture: 一个设置环境的函数。Hardhat 会对其进行快照，
  // 每次运行测试时会自动恢复到这个状态，比 beforeEach 更快。
  async function deployCounterFixture() {
    // 获取测试账号（Hardhat 默认提供 20 个）
    const [owner, otherAccount] = await ethers.getSigners();

    // 获取合约工厂
    const Counter = await ethers.getContractFactory("Counter");

    // 部署合约，传入构造函数参数 (初始值为 10)
    const counter = await Counter.deploy(10);

    // 返回我们在测试中需要的变量
    return { counter, owner, otherAccount };
  }

  describe("Deployment", function () {
    it("Should set the right initial count", async function () {
      const { counter } = await loadFixture(deployCounterFixture);
      // 注意：Solidity 的 uint256 返回的是 BigInt，所以比较时最好用 BigInt 或转为数字
      expect(await counter.count()).to.equal(10);
    });
  });

  describe("Transactions", function () {
    it("Should increment the count", async function () {
      const { counter } = await loadFixture(deployCounterFixture);

      // 调用 increment 函数
      await counter.increment();

      // 验证值是否变为了 11
      expect(await counter.count()).to.equal(11);
    });

    it("Should emit an event on increment", async function () {
      const { counter, owner } = await loadFixture(deployCounterFixture);

      // 测试事件是否正确触发
      await expect(counter.increment())
        .to.emit(counter, "CountUpdated")
        .withArgs(11, owner.address); // 验证事件参数
    });

    it("Should allow setting a specific count", async function () {
      const { counter } = await loadFixture(deployCounterFixture);

      await counter.setCount(99);
      expect(await counter.count()).to.equal(99);
    });
  });
});