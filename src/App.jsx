import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { AwardsPage } from './pages/AwardsPage';

function App() {
  return (
    <BrowserRouter basename="/BGM-Roundtable-and-Awards-2027">
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* <Route path="/awards" element={<AwardsPage />} /> */}
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="/awards.html" element={<Navigate to="/awards" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
