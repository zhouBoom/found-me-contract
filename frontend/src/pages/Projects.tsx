import { Plus, X, List, HandCoins } from 'lucide-react';
import { Link } from 'react-router-dom';
import FoundMeABI from '../abi/FoundMe.json';
import FoundTokenABI from '../abi/FoundToken.json';
import { useWallet } from '../context/WalletContext';
import { ethers } from 'ethers';
import { useState, useEffect } from 'react';

const CONTRACT_ADDRESS = "0x9A9f2CCfdE556A7E9Ff0848998Aa4a0CFD8863AE"; // FoundMe Address
const TOKEN_ADDRESS = "0x8A791620dd6260079BF849Dc5567aDC3F2FdC318";   // FoundToken Address

const Projects = () => {
    const { provider, isConnected } = useWallet();
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedProject, setSelectedProject] = useState<any>(null);
    const [records, setRecords] = useState<any[]>([]);
    const [donateAmount, setDonateAmount] = useState<{ [key: number]: string }>({});
    const [isProcessing, setIsProcessing] = useState(false);

    // 获取项目列表
    useEffect(() => {
        const fetchProjects = async () => {
            if (!isConnected || !provider) return;
            setLoading(true);
            try {
                const contract = new ethers.Contract(CONTRACT_ADDRESS, FoundMeABI.abi, provider);
                // 查询一下现在项目的数量
                const projectCount = await contract.getProjectCount();
                console.log(projectCount, "项目数量");
                console.log("正在调用 getProject...");
                // 这里的 result 是一个 Result 对象，包含 [data, nextCursor]
                const result = await contract.getProjects(0, 10);
                console.log("原始返回结果:", result);

                // 安全解构：按索引取值
                // result[0] 是 Project 结构体数组
                if (result && result[0]) {
                    const rawProjects = result[0];
                    const formattedProjects = rawProjects.map((p: any, index: number) => ({
                        id: index, // 保存 ID 用于后续调用
                        // 兼容某些环境下可能是数组形式访问 [0], [1]...
                        // 如果 ABI 正确，p.name 等属性也应该存在
                        name: p.name || p[0],
                        amount: (p.amount || p[1]).toString(),
                        description: p.description || p[2],
                        received: (p.received || p[3]).toString(),
                        exists: p.exists || p[4]
                    }));

                    console.log("格式化后的项目数据:", formattedProjects);
                    setProjects(formattedProjects);
                }
            } catch (err) {
                console.error("加载项目失败:", err);
            }
            setLoading(false);
        }
        fetchProjects()
    }, [isConnected, provider])

    // 处理捐款
    const handleDonate = async (projectId: number) => {
        const amountStr = donateAmount[projectId];
        if (!amountStr || parseFloat(amountStr) <= 0) return alert("请输入有效金额");
        if (!provider) return;

        try {
            setIsProcessing(true);
            const signer = await provider.getSigner();
            const amountWei = BigInt(amountStr); // 假设 Token 精度处理简化，或者直接是 wei

            // 1. Approve Token
            const tokenContract = new ethers.Contract(TOKEN_ADDRESS, FoundTokenABI.abi, signer);
            console.log("Approving token...");
            const txApprove = await tokenContract.approve(CONTRACT_ADDRESS, amountWei);
            await txApprove.wait();
            console.log("Approved!");

            // 2. Call Fund
            const foundMeContract = new ethers.Contract(CONTRACT_ADDRESS, FoundMeABI.abi, signer);
            console.log("Funding project...");
            const txFund = await foundMeContract.found(projectId, amountWei);
            await txFund.wait();

            alert("捐款成功！感谢您的支持！");
            window.location.reload(); // 简单刷新页面更新数据
        } catch (err) {
            console.error(err);
            alert("交易失败，请查看控制台");
        } finally {
            setIsProcessing(false);
        }
    };

    // 查看详情并获取记录
    const openDetails = async (project: any) => {
        setSelectedProject(project);
        if (!provider) return;

        try {
            const contract = new ethers.Contract(CONTRACT_ADDRESS, FoundMeABI.abi, provider);
            const rawRecords = await contract.getFoundRecord(project.id);
            // 格式化记录
            const fmtRecords = rawRecords.map((r: any) => ({
                amount: r.amount.toString(),
                founder: r.founder
            }));
            setRecords(fmtRecords);
        } catch (err) {
            console.error("获取记录失败", err);
        }
    };

    return (
        <div className="page-transition container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>热门项目</h1>
                <Link to="/create" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Plus size={18} /> 发起项目
                </Link>
            </div>

            {loading ? <p>Loading...</p> : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                    {projects.map((project: any) => (
                        <div key={project.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                            <div style={{ height: '140px', background: 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)', borderRadius: '0.5rem', marginBottom: '1rem' }}></div>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{project.name}</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem', flex: 1, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                                {project.description}
                            </p>

                            <div style={{ marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                                    <span>已筹: {project.received}</span>
                                    <span style={{ color: 'var(--text-secondary)' }}>目标: {project.amount}</span>
                                </div>
                                <div style={{ width: '100%', height: '8px', background: 'rgba(0,0,0,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                                    <div style={{
                                        width: `${Math.min((parseFloat(project.received) / parseFloat(project.amount)) * 100, 100)}%`,
                                        height: '100%',
                                        background: 'var(--primary-color)'
                                    }}></div>
                                </div>
                            </div>

                            {/* 捐款输入区 */}
                            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                                <input
                                    type="number"
                                    placeholder="金额"
                                    style={{ flex: 1, padding: '0.5rem', borderRadius: '0.5rem', border: '1px solid #ccc' }}
                                    value={donateAmount[project.id] || ''}
                                    onChange={(e) => setDonateAmount({ ...donateAmount, [project.id]: e.target.value })}
                                />
                                <button
                                    className="btn-primary"
                                    style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                                    onClick={() => handleDonate(project.id)}
                                    disabled={isProcessing}
                                >
                                    {isProcessing ? "..." : "捐款"}
                                </button>
                            </div>

                            <button className="btn-outline" style={{ width: '100%' }} onClick={() => openDetails(project)}>
                                <List size={16} style={{ marginRight: '5px', verticalAlign: 'text-bottom' }} /> 查看详情
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal 弹窗 */}
            {selectedProject && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
                }}>
                    <div className="glass-panel" style={{ width: '90%', maxWidth: '600px', padding: '2rem', background: '#fff', maxHeight: '90vh', overflowY: 'auto' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                            <h2 style={{ fontSize: '1.5rem' }}>{selectedProject.name}</h2>
                            <button onClick={() => setSelectedProject(null)}><X /></button>
                        </div>

                        <div style={{ marginBottom: '2rem', lineHeight: '1.6' }}>
                            <p style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>项目描述：</p>
                            <p>{selectedProject.description}</p>
                        </div>

                        <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <HandCoins size={20} /> 捐赠记录
                        </h3>

                        {records.length === 0 ? (
                            <p style={{ color: '#999', textAlign: 'center', padding: '1rem' }}>暂无捐赠记录</p>
                        ) : (
                            <ul style={{ listStyle: 'none', borderTop: '1px solid #eee' }}>
                                {records.map((rec, i) => (
                                    <li key={i} style={{ padding: '0.75rem 0', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                                        <span style={{ fontFamily: 'monospace' }}>{rec.founder.slice(0, 6)}...{rec.founder.slice(-4)}</span>
                                        <span style={{ fontWeight: 'bold', color: 'var(--primary-color)' }}>+{rec.amount} FND</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Projects;
