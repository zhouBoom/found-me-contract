import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ethers } from 'ethers';

interface WalletContextType {
    account: string;
    provider: ethers.BrowserProvider | null;
    connectWallet: () => Promise<void>;
    isConnected: boolean;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const WalletProvider = ({ children }: { children: ReactNode }) => {
    const [account, setAccount] = useState<string>("");
    const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);

    const getEthereumObject = () => window.ethereum;

    const connectWallet = async () => {
        const ethereum = getEthereumObject();
        if (!ethereum) {
            alert("请安装 MetaMask!");
            return;
        }

        try {
            const browserProvider = new ethers.BrowserProvider(ethereum);
            setProvider(browserProvider);

            const accounts = await ethereum.request({
                method: "eth_requestAccounts",
            });
            setAccount(accounts[0]);
        } catch (error) {
            console.error("Connection error:", error);
        }
    };

    useEffect(() => {
        const checkConnection = async () => {
            const ethereum = getEthereumObject();
            if (ethereum) {
                const browserProvider = new ethers.BrowserProvider(ethereum);
                setProvider(browserProvider);
                const accounts = await ethereum.request({ method: "eth_accounts" });
                if (accounts.length > 0) {
                    setAccount(accounts[0]);
                }
            }
        };
        checkConnection();
    }, []);

    return (
        <WalletContext.Provider value={{ account, provider, connectWallet, isConnected: !!account }}>
            {children}
        </WalletContext.Provider>
    );
};

export const useWallet = () => {
    const context = useContext(WalletContext);
    if (context === undefined) {
        throw new Error('useWallet must be used within a WalletProvider');
    }
    return context;
};
