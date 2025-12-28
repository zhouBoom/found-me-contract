import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("FoundMeModule", (m) => {
    // 1. 部署 ERC20 测试代币，传入初始供应量 1,000,000
    const token = m.contract("FoundToken", [1000000n]);

    // 2. 部署 FoundMe 合约，传入 Token 地址作为参数
    const foundMe = m.contract("FoundMe", [token]);

    return { token, foundMe };
});
