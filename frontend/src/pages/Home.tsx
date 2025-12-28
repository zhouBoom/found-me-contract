import { Link } from 'react-router-dom';
import { ArrowRight, Box, Shield, Zap } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
import FoundTokenABI from '../abi/FoundToken.json';
import { ethers } from 'ethers';

const TOKEN_ADDRESS = "0x8A791620dd6260079BF849Dc5567aDC3F2FdC318";

const Home = () => {
    const { provider } = useWallet();
    const handleMintToken = async () => {
        if (!provider) return;
        console.log("Minting token...");
        const signer = await provider.getSigner();
        const tokenContract = await new ethers.Contract(TOKEN_ADDRESS, FoundTokenABI.abi, signer);
        const tx = await tokenContract.mint(signer.getAddress(), 10000);
        await tx.wait();
        console.log("Minted token!");
    }
    return (
        <div className="page-transition container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
            {/* Hero Section */}
            <section style={{ textAlign: 'center', marginBottom: '6rem' }}>
                <h1 style={{
                    fontSize: '4rem',
                    fontWeight: 800,
                    lineHeight: 1.2,
                    marginBottom: '1.5rem',
                    background: 'linear-gradient(135deg, #1e293b 0%, #6366f1 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    去中心化众筹<br />未来的起点
                </h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
                    FoundMe 是一个基于区块链的透明、安全众筹平台。让每一个伟大的想法都能找到支持者。
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <Link to="/projects" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        浏览项目 <ArrowRight size={20} />
                    </Link>
                    <Link to="/create" className="btn-outline">
                        发起筹款
                    </Link>
                    <button className="btn-outline" onClick={handleMintToken}>
                        Mint Token
                    </button>
                </div>
            </section>

            {/* Features Grid */}
            <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                <FeatureCard
                    icon={<Shield size={32} color="var(--primary-color)" />}
                    title="安全透明"
                    description="基于智能合约，资金流向公开透明，不可篡改，保障每一分钱的去向。"
                />
                <FeatureCard
                    icon={<Zap size={32} color="var(--secondary-color)" />}
                    title="高效便捷"
                    description="无需繁琐审核，连接钱包即可快速参与或发起项目，全球无障碍。"
                />
                <FeatureCard
                    icon={<Box size={32} color="var(--accent-color)" />}
                    title="去中心化"
                    description="无中介费，社区自治。资金由代码托管，达成目标自动释放。"
                />
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, description }: { icon: any, title: string, description: string }) => (
    <div className="glass-panel" style={{ padding: '2rem', transition: 'transform 0.3s ease' }}>
        <div style={{ marginBottom: '1.5rem' }}>{icon}</div>
        <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem' }}>{title}</h3>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{description}</p>
    </div>
);

export default Home;
