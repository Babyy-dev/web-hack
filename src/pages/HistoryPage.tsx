
import { ExternalLink, Clock } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';

const HistoryPage = () => {
    const historyData = [
        { id: '1', student: 'Alex Johnson', skill: 'Web3 Hackathon 2024', date: '2024-02-15', hash: '0xabc...123' },
        { id: '2', student: 'Sarah Lee', skill: 'React Advanced', date: '2024-02-14', hash: '0xdef...456' },
        { id: '3', student: 'Mike Chen', skill: 'Solidity Basics', date: '2024-02-10', hash: '0x789...012' },
    ];

    return (
        <DashboardLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Certificate History</h1>
                <p className="text-slate-600 dark:text-slate-400">View all certificates issued by this account.</p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm transition-colors duration-300">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-600 dark:text-slate-400">
                        <thead className="bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-200 uppercase font-medium">
                            <tr>
                                <th className="px-6 py-4 whitespace-nowrap">Student</th>
                                <th className="px-6 py-4 whitespace-nowrap">Skill / Event</th>
                                <th className="px-6 py-4 whitespace-nowrap">Date</th>
                                <th className="px-6 py-4 whitespace-nowrap">Tx Hash</th>
                                <th className="px-6 py-4 whitespace-nowrap">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                            {historyData.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <td className="px-6 py-4 text-slate-900 dark:text-white font-medium whitespace-nowrap">{item.student}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{item.skill}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-4 h-4" />
                                            {item.date}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-mono text-xs text-slate-500 whitespace-nowrap">{item.hash}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <a href="#" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 flex items-center gap-1 font-medium">
                                            View <ExternalLink className="w-3 h-3" />
                                        </a>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default HistoryPage;
