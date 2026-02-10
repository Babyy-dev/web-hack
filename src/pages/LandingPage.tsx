import { motion } from 'framer-motion';
import { ArrowRight, Shield, Award, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

const LandingPage = () => {
    const { isAuthenticated, login } = useAuth();

    return (
        <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-white pt-16 transition-colors duration-300">
            {/* Hero Section */}
            <section className="relative overflow-hidden pt-20 pb-32">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 opacity-30 dark:opacity-100 transition-opacity duration-300">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500/20 rounded-full blur-[100px]" />
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-[100px]" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-slate-900 dark:text-white">
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 dark:from-indigo-400 dark:via-purple-400 dark:to-cyan-400">
                                Secure & Verifiable
                            </span>
                            <br />
                            Skill Credentials
                        </h1>
                        <p className="mt-4 text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto mb-10">
                            Issue tamper-proof certificates on the blockchain. Verify skills instantly
                            with zero intermediaries. Trusted by top institutions.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link
                                to="/verify"
                                className="px-8 py-4 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-lg transition-all shadow-lg hover:shadow-indigo-500/25 flex items-center justify-center gap-2 group"
                            >
                                Verify a Certificate
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>

                            {isAuthenticated ? (
                                <Link
                                    to="/dashboard"
                                    className="px-8 py-4 rounded-full bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-semibold text-lg transition-all border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 shadow-sm"
                                >
                                    Go to Dashboard
                                </Link>
                            ) : (
                                <Link
                                    to="/dashboard"
                                    className="px-8 py-4 rounded-full bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-semibold text-lg transition-all border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 shadow-sm"
                                >
                                    Issuer Login (Connect Wallet)
                                </Link>
                            )}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-20 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Why Blockchain Verification?</h2>
                        <p className="text-slate-600 dark:text-slate-400">Traditional certificates can be forged. Ours are immutable.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <Shield className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />,
                                title: 'Tamper-Proof',
                                description: 'Certificates are hashed and stored on the blockchain, making them impossible to alter.',
                            },
                            {
                                icon: <Award className="w-10 h-10 text-purple-600 dark:text-purple-400" />,
                                title: 'Instant Verification',
                                description: 'Recruiters can verify credentials in seconds by scanning a QR code or entering an ID.',
                            },
                            {
                                icon: <CheckCircle className="w-10 h-10 text-cyan-600 dark:text-cyan-400" />,
                                title: 'Global Trust',
                                description: 'A decentralized standard for skill verification accepted worldwide.',
                            },
                        ].map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="p-8 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-indigo-500/50 transition-colors shadow-sm dark:shadow-none"
                            >
                                <div className="mb-4 bg-slate-100 dark:bg-slate-900 w-16 h-16 rounded-xl flex items-center justify-center border border-slate-200 dark:border-slate-700">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">{feature.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
