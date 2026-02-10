
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import IssuerDashboard from './pages/IssuerDashboard';
import VerificationPage from './pages/VerificationPage';
import LoginPage from './pages/LoginPage';

import HistoryPage from './pages/HistoryPage';

import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-indigo-500/30 transition-colors duration-300">
            <Navbar />
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/dashboard" element={<IssuerDashboard />} />
              <Route path="/dashboard/issue" element={<IssuerDashboard />} />
              <Route path="/dashboard/history" element={<HistoryPage />} />
              <Route path="/verify" element={<VerificationPage />} />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
