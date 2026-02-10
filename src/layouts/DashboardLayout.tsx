
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Upload, FileText, Settings, LogOut, ShieldCheck } from 'lucide-react';

interface DashboardLayoutProps {
    children: React.ReactNode;
}

import { useAuth } from '../context/AuthContext';
import { Wallet } from 'lucide-react';

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
    const location = useLocation();
    const { isAuthenticated, walletAddress, logout, login } = useAuth();

    const menuItems = [
        { name: 'Overview', icon: <LayoutDashboard className="w-5 h-5" />, path: '/dashboard' },
        { name: 'Issue Certificate', icon: <Upload className="w-5 h-5" />, path: '/dashboard/issue' },
        { name: 'History', icon: <FileText className="w-5 h-5" />, path: '/dashboard/history' },
        { name: 'Settings', icon: <Settings className="w-5 h-5" />, path: '/dashboard/settings' },
    ];

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen pt-20 flex items-center justify-center bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
                <div className="text-center p-8 max-w-md">
                    <div className="w-20 h-20 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Wallet className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Connect Wallet</h2>
                    <p className="text-slate-600 dark:text-slate-400 mb-8">
                        You need to connect your wallet to access the Issuer Dashboard and manage certificates.
                    </p>
                    <button
                        onClick={() => login('0x71C...9A23')}
                        className="w-full px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-semibold text-lg transition-all shadow-lg hover:shadow-indigo-500/25 mb-4"
                    >
                        Connect Wallet
                    </button>

                    <div className="relative mb-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-300 dark:border-slate-700"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-slate-50 dark:bg-slate-950 text-slate-500">Or continue with</span>
                        </div>
                    </div>

                    <Link
                        to="/login"
                        className="block w-full px-8 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-full font-semibold text-lg transition-all"
                    >
                        Login with Email
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
            {/* Sidebar */}
            <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 hidden md:flex flex-col transition-colors duration-300">
                <div className="p-6 flex items-center gap-2 border-b border-slate-200 dark:border-slate-800">
                    <ShieldCheck className="w-8 h-8 text-indigo-600 dark:text-indigo-500" />
                    <span className="text-xl font-bold font-display text-slate-900 dark:text-white">CertVerify</span>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${location.pathname === item.path
                                ? 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
                                }`}
                        >
                            {item.icon}
                            <span className="font-medium">{item.name}</span>
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-200 dark:border-slate-800">
                    <button
                        onClick={logout}
                        className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-slate-600 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                        <span className="font-medium">Disconnect Wallet</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="h-16 bg-white/80 dark:bg-slate-900/50 backdrop-blur border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 transition-colors duration-300">
                    <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                        {menuItems.find(i => i.path === location.pathname)?.name || 'Dashboard'}
                    </h2>
                    <div className="flex items-center gap-4">
                        <div className="px-3 py-1 bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 rounded-full text-xs font-mono text-indigo-600 dark:text-indigo-400">
                            {walletAddress}
                        </div>
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-cyan-500 ring-2 ring-white dark:ring-slate-800"></div>
                    </div>
                </header>
                <main className="flex-1 overflow-y-auto p-6 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
