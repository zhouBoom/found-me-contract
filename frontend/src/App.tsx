import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import CounterABI from './abi/Counter.json'; // 导入刚才复制的 ABI
import './App.css';

// 填入你刚才部署脚本 (deploy.ts) 输出的合约地址
// 例如: "0x5FbDB2315678afecb367f032d93F642f64180aa3"
const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

function App() {
  const [count, setCount] = useState<string>("0");
  const [account, setAccount] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  // 1. 初始化Provider (连接以太坊节点的通道)
  // 在 Ethers v6 中，使用 BrowserProvider 包装 window.ethereum
  const getEthereumObject = () => window.ethereum;

  // 2. 连接钱包
  const connectWallet = async () => {
    const ethereum = getEthereumObject();
    if (!ethereum) {
      alert("请安装 MetaMask!");
      return;
    }

    try {
      // 请求用户授权连接
      const accounts = await ethereum.request({
        method: "eth_requestAccounts",
      });
      setAccount(accounts[0]);
      await fetchCount(); // 连接成功后立刻读取数据
    } catch (error) {
      console.error(error);
    }
  };

  // 3. 读取合约数据 (Read Only - 不需要 Gas，不需要签名)
  const fetchCount = async () => {
    const ethereum = getEthereumObject();
    if (ethereum) {
      // Provider: 负责只读操作，类似 HTTP GET
      const provider = new ethers.BrowserProvider(ethereum);
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CounterABI.abi, provider);

      try {
        const data = await contract.count();
        // data 是 BigInt 类型，React 无法直接渲染 BigInt，需要转字符串
        console.log("Current Count:", data.toString());
        setCount(data.toString());
      } catch (error) {
        console.error("Error fetching count:", error);
      }
    }
  };

  // 4. 写入合约数据 (Write - 需要 Gas，需要签名)
  const incrementCounter = async () => {
    const ethereum = getEthereumObject();
    if (ethereum) {
      try {
        setIsLoading(true);
        // Signer: 负责写操作，代表用户签名交易，类似 HTTP POST + Auth
        const provider = new ethers.BrowserProvider(ethereum);
        const signer = await provider.getSigner();

        // 注意这里第三个参数传的是 signer，而不是 provider
        const contract = new ethers.Contract(CONTRACT_ADDRESS, CounterABI.abi, signer);

        console.log("Mining transaction...");
        // 发起交易
        const tx = await contract.increment();

        // 等待交易被打包上链
        await tx.wait();

        console.log("Mined!", tx.hash);

        // 交易完成后，重新读取最新数值
        await fetchCount();
      } catch (error) {
        console.error("Error incrementing:", error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    // 页面加载时检查是否已连接
    const checkConnection = async () => {
      const ethereum = getEthereumObject();
      if (ethereum) {
        const accounts = await ethereum.request({ method: "eth_accounts" });
        if (accounts.length > 0) {
          setAccount(accounts[0]);
          fetchCount();
        }
      }
    }
    checkConnection();
  }, []);

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1>Web3 Counter App</h1>

      {/* 显示当前连接的账户 */}
      {!account ? (
        <button onClick={connectWallet}>Connect Wallet</button>
      ) : (
        <p>Connected: {account.slice(0, 6)}...{account.slice(-4)}</p>
      )}

      <div style={{ marginTop: "20px" }}>
        {/* 显示计数器数值 */}
        <h2>Count: {count}</h2>

        <button
          onClick={incrementCounter}
          disabled={isLoading || !account}
          style={{ padding: "10px 20px", fontSize: "16px" }}
        >
          {isLoading ? "Mining..." : "Increment +"}
        </button>
      </div>
    </div>
  );
}

export default App;