import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/pages/HomePage';
import { HowItWorksPage } from './components/pages/HowItWorksPage';
import { SecurityPage } from './components/pages/SecurityPage';
import { InnovationPage } from './components/pages/InnovationPage';
import { AccessibilityPage } from './components/pages/AccessibilityPage';
import { AdminPage } from './components/pages/AdminPage';
import { TransparencyPage } from './components/pages/TransparencyPage';
import { HelpPage } from './components/pages/HelpPage';
import { VotingFlow } from './components/VotingFlow';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/security" element={<SecurityPage />} />
            <Route path="/innovation" element={<InnovationPage />} />
            <Route path="/accessibility" element={<AccessibilityPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/transparency" element={<TransparencyPage />} />
            <Route path="/help" element={<HelpPage />} />
            <Route path="/vote" element={<VotingFlow />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
