const fs = require("fs");
const path = require("path");

async function main() {
    const frontendAbiDir = path.join(__dirname, "../frontend/src/abi");

    // 确保目标目录存在
    if (!fs.existsSync(frontendAbiDir)) {
        fs.mkdirSync(frontendAbiDir, { recursive: true });
    }

    // 定义要复制的合约名称
    const contracts = ["FoundMe", "FoundToken", "Counter"];

    contracts.forEach((contractName) => {
        // 1. 查找 Artifacts 路径
        const artifactPath = path.join(
            __dirname,
            `../artifacts/contracts/${contractName}.sol/${contractName}.json`
        );

        if (fs.existsSync(artifactPath)) {
            const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));

            // 2. 只提取我们需要的 ABI 部分
            const abiData = {
                abi: artifact.abi
            };

            // 3. 写入前端目录
            const destPath = path.join(frontendAbiDir, `${contractName}.json`);
            fs.writeFileSync(destPath, JSON.stringify(abiData, null, 2));

            console.log(`✅ Copied ABI: ${contractName} -> ${destPath}`);
        } else {
            console.warn(`⚠️ Warning: Artifact not found for ${contractName} at ${artifactPath}`);
        }
    });
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
