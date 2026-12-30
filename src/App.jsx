import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { AwardsPage } from './pages/AwardsPage';
import { JuryAndJudgingPage } from './pages/JuryAndJudgingPage';
import { HowToNominatePage } from './pages/HowToNominatePage';
import { RoundtablePage } from './pages/RoundtablePage';
import { SponsorsAndPartnersPage } from './pages/SponsorsAndPartnersPage';
import { FaqsAndTermsPage } from './pages/FaqsAndTermsPage';
import { ContactPage } from './pages/ContactPage';
import { NominationPortalPage } from './pages/NominationPortalPage';
import { ResetPasswordPage } from './pages/ResetPasswordPage';
import { AdminPage } from './pages/AdminPage';
import { BASE_PATH } from './utils/appPaths';

function App() {
  return (
    <BrowserRouter basename={BASE_PATH || '/'}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/awards" element={<AwardsPage />} />
        <Route path="/jury-and-judging" element={<JuryAndJudgingPage />} />
        <Route path="/how-to-nominate" element={<HowToNominatePage />} />
        <Route path="/roundtable" element={<RoundtablePage />} />
        <Route path="/sponsors-and-partners" element={<SponsorsAndPartnersPage />} />
        <Route path="/faqs-and-terms" element={<FaqsAndTermsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route
          path="/register"
          element={<NominationPortalPage authMode="register" />}
        />
        <Route
          path="/login"
          element={<NominationPortalPage authMode="login" />}
        />
        <Route path="/nomination-portal" element={<NominationPortalPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin/entries" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
