import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { useWallet } from '../context/WalletContext';
import CounterABI from '../abi/Counter.json';
import { Loader2 } from 'lucide-react';

const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

const Counter = () => {
    const { provider, isConnected } = useWallet();
    const [count, setCount] = useState<string>("0");
    const [isLoading, setIsLoading] = useState(false);

    // 3. 读取合约数据 (Read Only - 不需要 Gas，不需要签名)
    const fetchCount = async () => {
        if (provider) {
            // Provider: 负责只读操作，类似 HTTP GET
            const contract = new ethers.Contract(CONTRACT_ADDRESS, CounterABI.abi, provider);
            try {
                const data = await contract.count();
                // data 是 BigInt 类型，React 无法直接渲染 BigInt，需要转字符串
                console.log("当前计数 (Current Count):", data.toString());
                setCount(data.toString());
            } catch (error) {
                console.error("读取失败 (Error fetching count):", error);
            }
        }
    };

    // 4. 写入合约数据 (Write - 需要 Gas，需要签名)
    const incrementCounter = async () => {
        if (provider && isConnected) {
            try {
                setIsLoading(true);
                // Signer: 负责写操作，代表用户签名交易，类似 HTTP POST + Auth
                const signer = await provider.getSigner();
                const contract = new ethers.Contract(CONTRACT_ADDRESS, CounterABI.abi, signer);

                console.log("正在挖掘交易 (Mining transaction)...");
                // 发起交易
                const tx = await contract.increment();
                console.log("交易发送成功，Hash:", tx.hash);

                // 等待交易被打包上链
                await tx.wait();
                console.log("交易已确认 (Mined)!");

                // 交易完成后，重新读取最新数值
                await fetchCount();
            } catch (error) {
                console.error("交易失败 (Error incrementing):", error);
            } finally {
                setIsLoading(false);
            }
        }
    };

    useEffect(() => {
        if (provider) fetchCount();
    }, [provider]);

    return (
        <div className="page-transition container" style={{ paddingTop: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="glass-panel" style={{ padding: '3rem', width: '100%', maxWidth: '500px', textAlign: 'center' }}>
                <h2 style={{ marginBottom: '2rem', fontSize: '2rem' }}>智能合约计数器</h2>

                <div style={{
                    fontSize: '5rem',
                    fontWeight: 800,
                    color: 'var(--primary-color)',
                    marginBottom: '2rem',
                    textShadow: '0 4px 12px rgba(99, 102, 241, 0.3)'
                }}>
                    {count}
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                    <button
                        onClick={incrementCounter}
                        disabled={isLoading || !isConnected}
                        className="btn-primary"
                        style={{ minWidth: '150px', display: 'flex', justifyContent: 'center', gap: '0.5rem' }}
                    >
                        {isLoading ? <Loader2 className="spin" /> : "增加 +1"}
                    </button>

                    <button
                        onClick={fetchCount}
                        className="btn-outline"
                    >
                        刷新数据
                    </button>
                </div>

                {!isConnected && (
                    <p style={{ marginTop: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        * 请先连接钱包以进行写操作
                    </p>
                )}
            </div>
        </div>
    );
};

export default Counter;
