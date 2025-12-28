import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

// Mock data for now
const PROJECTS = [
    { id: 1, title: "NextGen Gaming Mouse", desc: "Revolutionary ergonomic design for pro gamers.", raised: "12.5", goal: "20", creator: "0x123...abc" },
    { id: 2, title: "EcoFriendly Water Bottle", desc: "Self-cleaning bottle made from recycled materials.", raised: "5.0", goal: "10", creator: "0x456...def" },
    { id: 3, title: "Decentralized Social Network", desc: "A privacy-first social platform on blockchain.", raised: "45.2", goal: "100", creator: "0x789...ghi" },
    { id: 4, title: "Indie Movie: The Void", desc: "Sci-fi short film about space exploration.", raised: "2.1", goal: "15", creator: "0xabc...123" },
];

const Projects = () => {
    return (
        <div className="page-transition container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>热门项目</h1>
                <Link to="/create" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Plus size={18} /> 发起项目
                </Link>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                {PROJECTS.map((project) => (
                    <div key={project.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ height: '140px', background: '#e2e8f0', borderRadius: '0.5rem', marginBottom: '1rem' }}></div>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{project.title}</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem', flex: 1 }}>{project.desc}</p>

                        <div style={{ marginBottom: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                                <span>已筹: {project.raised} ETH</span>
                                <span style={{ color: 'var(--text-secondary)' }}>目标: {project.goal} ETH</span>
                            </div>
                            <div style={{ width: '100%', height: '8px', background: 'rgba(0,0,0,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                                <div style={{
                                    width: `${(parseFloat(project.raised) / parseFloat(project.goal)) * 100}%`,
                                    height: '100%',
                                    background: 'var(--primary-color)'
                                }}></div>
                            </div>
                        </div>

                        <button className="btn-outline" style={{ width: '100%', marginTop: 'auto' }}>
                            查看详情
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Projects;
