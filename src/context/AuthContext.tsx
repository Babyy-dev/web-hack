import React, { createContext, useContext, useState, useEffect } from 'react';

type UserType = 'wallet' | 'email';

interface AuthContextType {
    isAuthenticated: boolean;
    userType: UserType | null;
    walletAddress: string | null;
    email: string | null;
    login: (address: string) => void;
    loginWithEmail: (email: string) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const [userType, setUserType] = useState<UserType | null>(null);
    const [walletAddress, setWalletAddress] = useState<string | null>(null);
    const [email, setEmail] = useState<string | null>(null);

    // Check for existing session on mount
    useEffect(() => {
        const storedAuth = localStorage.getItem('isAuthenticated');
        const storedUserType = localStorage.getItem('userType') as UserType;
        const storedAddress = localStorage.getItem('walletAddress');
        const storedEmail = localStorage.getItem('email');

        if (storedAuth === 'true') {
            setIsAuthenticated(true);
            setUserType(storedUserType);
            if (storedUserType === 'wallet') setWalletAddress(storedAddress);
            if (storedUserType === 'email') setEmail(storedEmail);
        }
    }, []);

    const login = (address: string) => {
        setIsAuthenticated(true);
        setUserType('wallet');
        setWalletAddress(address);
        setEmail(null);
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userType', 'wallet');
        localStorage.setItem('walletAddress', address);
        localStorage.removeItem('email');
    };

    const loginWithEmail = (emailStr: string) => {
        setIsAuthenticated(true);
        setUserType('email');
        setEmail(emailStr);
        setWalletAddress(null);
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userType', 'email');
        localStorage.setItem('email', emailStr);
        localStorage.removeItem('walletAddress');
    };

    const logout = () => {
        setIsAuthenticated(false);
        setUserType(null);
        setWalletAddress(null);
        setEmail(null);
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('userType');
        localStorage.removeItem('walletAddress');
        localStorage.removeItem('email');
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, userType, walletAddress, email, login, loginWithEmail, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
