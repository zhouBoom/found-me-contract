import { Link, useLocation } from 'react-router-dom';
import { useWallet } from '../context/WalletContext';
import { Wallet, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
    const { account, connectWallet, isConnected } = useWallet();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const isActive = (path: string) => location.pathname === path;

    const navLinks = [
        { name: '首页', path: '/' },
        { name: '计数器', path: '/counter' },
        { name: '项目列表', path: '/projects' },
        { name: '创建项目', path: '/create' },
    ];

    return (
        <nav className="glass-panel" style={{
            position: 'sticky',
            top: '1rem',
            margin: '0 1rem',
            zIndex: 100,
            padding: '0.75rem 1.5rem'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 0 }}>
                {/* Logo */}
                <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    FoundMe
                </Link>

                {/* Desktop Links */}
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-menu">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            style={{
                                color: isActive(link.path) ? 'var(--primary-color)' : 'var(--text-secondary)',
                                fontWeight: isActive(link.path) ? 600 : 500,
                                position: 'relative'
                            }}
                        >
                            {link.name}
                            {isActive(link.path) && (
                                <span style={{ position: 'absolute', bottom: '-4px', left: 0, width: '100%', height: '2px', background: 'var(--primary-color)', borderRadius: '2px' }} />
                            )}
                        </Link>
                    ))}
                </div>

                {/* Wallet Button */}
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                        onClick={connectWallet}
                        className={isConnected ? "glass-panel" : "btn-primary"}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.5rem 1rem',
                            fontSize: '0.9rem',
                            borderRadius: '2rem',
                            cursor: isConnected ? 'default' : 'pointer'
                        }}
                    >
                        <Wallet size={18} />
                        {isConnected ? `${account.slice(0, 6)}...${account.slice(-4)}` : "Connect Wallet"}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
