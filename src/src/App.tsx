import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { Toaster } from '../components/ui/sonner';
import Navigation from './components/layout/Navigation';
import Footer from './components/layout/Footer';
import LoadingSpinner from './components/layout/LoadingSpinner';

// Lazy load pages for performance
const Home = lazy(() => import('./pages/Home'));
const EyeScanning = lazy(() => import('./pages/EyeScanning'));
const EdgeAI = lazy(() => import('./pages/EdgeAI'));
const LCLens = lazy(() => import('./pages/LCLens'));
const Hardware = lazy(() => import('./pages/Hardware'));
const Dashboard = lazy(() => import('./pages/Dashboard'));

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1">
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/eye-scanning" element={<EyeScanning />} />
              <Route path="/edge-ai" element={<EdgeAI />} />
              <Route path="/lc-lens" element={<LCLens />} />
              <Route path="/hardware" element={<Hardware />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <Toaster />
      </div>
    </BrowserRouter>
  );
}
