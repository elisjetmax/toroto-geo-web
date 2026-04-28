import 'leaflet/dist/leaflet.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { useEffect } from 'react';
import DashboardPage from './pages/DashboardPage';

function App() {
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="*" element={<div className="p-8 text-white">404 — Not Found</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
