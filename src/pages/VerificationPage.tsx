import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { Search, CheckCircle, XCircle, Calendar, User } from 'lucide-react';
import { motion } from 'framer-motion';

interface VerificationResult {
    status: 'valid' | 'invalid';
    student?: string;
    event?: string;
    date?: string;
    issuer?: string;
}

const VerificationPage: React.FC = () => {
    const [query, setQuery] = useState<string>('');
    const [result, setResult] = useState<VerificationResult | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    const handleVerify = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setResult(null);

        // Simulate verification
        setTimeout(() => {
            setLoading(false);
            if (query.trim().length > 5) {
                setResult({
                    status: 'valid',
                    student: 'Alex Johnson',
                    event: 'Web3 Hackathon 2024',
                    date: '2024-02-15',
                    issuer: 'Tech University'
                });
            } else {
                setResult({ status: 'invalid' });
            }
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300">
            <Navbar />

            <div className="pt-32 pb-20 px-4">
                <div className="max-w-xl mx-auto">
                    <div className="text-center mb-10">
                        <h1 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">Verify Credential</h1>
                        <p className="text-slate-600 dark:text-slate-400">Enter a certificate ID or hash to verify its authenticity.</p>
                    </div>

                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-2 mb-8 shadow-2xl transition-colors duration-300">
                        <form onSubmit={handleVerify} className="relative flex items-center">
                            <Search className="absolute left-4 w-5 h-5 text-slate-400 dark:text-slate-500" />
                            <input
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Certificate ID or Hash..."
                                className="w-full bg-transparent border-none text-slate-900 dark:text-white pl-12 pr-4 py-4 focus:outline-none focus:ring-0 placeholder:text-slate-400 dark:placeholder:text-slate-600"
                            />
                            <button
                                type="submit"
                                disabled={loading || !query}
                                className="absolute right-2 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/20"
                            >
                                {loading ? 'Verifying...' : 'Verify'}
                            </button>
                        </form>
                    </div>

                    {result && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`rounded-2xl p-6 border transition-colors duration-300 ${result.status === 'valid'
                                ? 'bg-green-50 dark:bg-green-500/5 border-green-200 dark:border-green-500/20'
                                : 'bg-red-50 dark:bg-red-500/5 border-red-200 dark:border-red-500/20'
                                }`}
                        >
                            <div className="flex items-center gap-4 mb-6">
                                {result.status === 'valid' ? (
                                    <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-500/10 flex items-center justify-center">
                                        <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-500" />
                                    </div>
                                ) : (
                                    <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-500/10 flex items-center justify-center">
                                        <XCircle className="w-6 h-6 text-red-600 dark:text-red-500" />
                                    </div>
                                )}
                                <div>
                                    <h3 className={`text-xl font-bold ${result.status === 'valid' ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'
                                        }`}>
                                        {result.status === 'valid' ? 'Valid Certificate' : 'Invalid or Tampered'}
                                    </h3>
                                    <p className="text-slate-600 dark:text-slate-400 text-sm">
                                        {result.status === 'valid'
                                            ? 'The certificate hash matches the blockchain record.'
                                            : 'No record found for this ID.'}
                                    </p>
                                </div>
                            </div>

                            {result.status === 'valid' && (
                                <div className="space-y-4 border-t border-slate-200 dark:border-slate-700/50 pt-4">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-slate-500 dark:text-slate-500">Student</span>
                                        <span className="font-medium flex items-center gap-2 text-slate-900 dark:text-slate-200">
                                            <User className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
                                            {result.student}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-slate-500 dark:text-slate-500">Event/Skill</span>
                                        <span className="font-medium text-indigo-600 dark:text-indigo-300">{result.event}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-slate-500 dark:text-slate-500">Issued On</span>
                                        <span className="font-medium flex items-center gap-2 text-slate-900 dark:text-slate-200">
                                            <Calendar className="w-4 h-4 text-slate-400" />
                                            {result.date}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-slate-500 dark:text-slate-500">Issuer</span>
                                        <span className="font-medium text-slate-700 dark:text-slate-300">{result.issuer}</span>
                                    </div>
                                </div>
                            )}

                            {/* Verify Another Button */}
                            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-700/50 flex justify-center">
                                <button
                                    onClick={() => { setResult(null); setQuery(''); }}
                                    className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium text-sm transition-colors"
                                >
                                    Verify Another Certificate
                                </button>
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default VerificationPage;
