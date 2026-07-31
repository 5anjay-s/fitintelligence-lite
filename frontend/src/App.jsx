import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import InteractiveBackground from './components/InteractiveBackground';
import Home from './pages/Home';
import Analyze from './pages/Analyze';
import Results from './pages/Results';
import CheckIn from './pages/CheckIn';
import History from './pages/History';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-surface-0 relative">
        <InteractiveBackground />
        <div className="relative z-10">
          <Navbar />
          <main className="max-w-[1200px] mx-auto px-6 py-12">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/analyze" element={<Analyze />} />
              <Route path="/results" element={<Results />} />
              <Route path="/checkin" element={<CheckIn />} />
              <Route path="/history" element={<History />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}
