import { useState } from 'react';
import FoundMeABI from '../abi/FoundMe.json';
import { useWallet } from '../context/WalletContext';
import { ethers } from 'ethers';

const CONTRACT_ADDRESS = "0x610178dA211FEF7D417bC0e6FeD39F05609AD788";
const CreateProject = () => {
    // 1. 获取钱包连接
    const { provider, isConnected } = useWallet();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        goal: 0,
        deadline: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!provider || !isConnected) {
            alert("请先连接钱包");
            return;
        }
        // 获取 Signer (只有 Signer 才能发起写操作)
        const signer = await provider.getSigner();
        // 使用 signer 连接合约
        const contract = new ethers.Contract(CONTRACT_ADDRESS, FoundMeABI.abi, signer);
        const tx = await contract.createFoundProject(
            formData.title,
            formData.goal,
            formData.description
        );
        console.log(tx, "createFoundProject返回的交易");
        // 等待交易被打包上链
        await tx.wait();
        console.log("交易已确认 (Mined)!");
        // 查询一下现在项目的数量
        const projectCount = await contract.getProjectCount();
        console.log(projectCount, "项目数量");
    };

    return (
        <div className="page-transition container" style={{ paddingTop: '2rem', paddingBottom: '4rem', maxWidth: '600px' }}>
            <div className="glass-panel" style={{ padding: '2.5rem' }}>
                <h1 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center' }}>发起您的筹款项目</h1>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>项目标题</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="给您的项目起个响亮的名字"
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none' }}
                            required
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>项目描述</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="详细介绍您的创意..."
                            rows={4}
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none', resize: 'vertical' }}
                            required
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>筹款目标 (ETH)</label>
                            <input
                                type="number"
                                name="goal"
                                value={formData.goal}
                                onChange={handleChange}
                                placeholder="10"
                                step="0.1"
                                min="0"
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none' }}
                                required
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>截止日期</label>
                            <input
                                type="date"
                                name="deadline"
                                value={formData.deadline}
                                onChange={handleChange}
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none' }}
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn-primary" style={{ marginTop: '1rem', width: '100%' }}>
                        确认发布
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateProject;
