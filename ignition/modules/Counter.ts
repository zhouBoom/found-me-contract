import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("CounterModule", (m) => {
  // 部署 Counter 合约，传入构造函数参数: 10
  const counter = m.contract("Counter", [10n]);

  return { counter };
});
