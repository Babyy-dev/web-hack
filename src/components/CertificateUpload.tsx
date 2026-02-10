import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, Loader2, QrCode, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FormData {
    studentName: string;
    skillName: string;
    organization: string;
    date: string;
}

const CertificateUpload: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [isDragOver, setIsDragOver] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [success, setSuccess] = useState<boolean>(false);
    const [formData, setFormData] = useState<FormData>({
        studentName: '',
        skillName: '',
        organization: '',
        date: new Date().toISOString().split('T')[0]
    });

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragOver(true);
    };

    const handleDragLeave = () => {
        setIsDragOver(false);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragOver(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0]);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setSuccess(true);
        }, 2000);
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xl transition-colors duration-300">
                <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">Issue New Certificate</h3>

                {success ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-10"
                    >
                        <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-500" />
                        </div>
                        <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Certificate Issued!</h4>
                        <p className="text-slate-600 dark:text-slate-400 mb-6">The certificate has been hashed and stored on the blockchain.</p>

                        <div className="flex flex-wrap gap-3 justify-center mb-6">
                            <button className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2">
                                <QrCode className="w-4 h-4" />
                                Download QR
                            </button>
                            <button className="px-5 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg font-medium transition-colors flex items-center gap-2">
                                <Share2 className="w-4 h-4" />
                                Share Link
                            </button>
                        </div>

                        <button
                            onClick={() => { setSuccess(false); setFile(null); setFormData({ studentName: '', skillName: '', organization: '', date: new Date().toISOString().split('T')[0] }) }}
                            className="text-sm text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 underline underline-offset-4"
                        >
                            Issue Another Certificate
                        </button>
                    </motion.div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* File Upload Area */}
                        <div
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            className={`relative border-2 border-dashed rounded-xl p-10 text-center transition-colors cursor-pointer
                        ${isDragOver
                                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10'
                                    : file
                                        ? 'border-green-500/50 bg-green-50 dark:bg-green-500/5'
                                        : 'border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600 bg-slate-50 dark:bg-slate-800/50'
                                }`}
                        >
                            <input
                                type="file"
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                onChange={handleFileChange}
                                accept="image/*,application/pdf"
                            />

                            <AnimatePresence mode="wait">
                                {file ? (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="flex flex-col items-center"
                                    >
                                        <FileText className="w-10 h-10 text-green-500 dark:text-green-400 mb-2" />
                                        <p className="font-medium text-slate-900 dark:text-white">{file.name}</p>
                                        <p className="text-sm text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                        <button
                                            type="button"
                                            onClick={(e) => { e.preventDefault(); setFile(null); }}
                                            className="mt-4 px-3 py-1 text-xs bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded transition-colors"
                                        >
                                            Remove
                                        </button>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                    >
                                        <Upload className="w-10 h-10 text-slate-400 dark:text-slate-500 mx-auto mb-3" />
                                        <p className="text-slate-700 dark:text-slate-300 font-medium">Click or drag certificate file here</p>
                                        <p className="text-sm text-slate-500 mt-1">PDF, JPG, PNG up to 10MB</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-600 dark:text-slate-400">Student Name</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600"
                                    placeholder="e.g. Alex Johnson"
                                    value={formData.studentName}
                                    onChange={e => setFormData({ ...formData, studentName: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-600 dark:text-slate-400">Skill / Event</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600"
                                    placeholder="e.g. React Hackathon"
                                    value={formData.skillName}
                                    onChange={e => setFormData({ ...formData, skillName: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-600 dark:text-slate-400">Issuing Organization</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600"
                                    placeholder="e.g. Tech University"
                                    value={formData.organization}
                                    onChange={e => setFormData({ ...formData, organization: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-600 dark:text-slate-400">Issue Date</label>
                                <input
                                    type="date"
                                    required
                                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                                    value={formData.date}
                                    onChange={e => setFormData({ ...formData, date: e.target.value })}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={!file || loading}
                            className={`w-full py-3 rounded-lg font-semibold text-lg transition-all flex items-center justify-center gap-2
                            ${!file || loading
                                    ? 'bg-slate-200 dark:bg-slate-800 text-slate-500 cursor-not-allowed'
                                    : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/20'
                                }`}
                        >
                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Issue Certificate'}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default CertificateUpload;
