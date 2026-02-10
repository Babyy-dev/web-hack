import DashboardLayout from '../layouts/DashboardLayout';
import CertificateUpload from '../components/CertificateUpload';

const IssuerDashboard = () => {
    return (
        <DashboardLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Issue Certificates</h1>
                <p className="text-slate-600 dark:text-slate-400">Upload and issue verifiable credentials to the blockchain.</p>
            </div>

            <CertificateUpload />
        </DashboardLayout>
    );
};

export default IssuerDashboard;
