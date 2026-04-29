import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
// Placeholder pages - will be created in next steps
const ComingSoon = () => (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <h1 className="text-4xl font-bold">Coming Soon</h1>
    </div>
);

const NotFound = () => (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
            <h1 className="text-9xl font-black tracking-tight bg-clip-text text-transparent from-orange-400 via-amber-400 to-yellow-300 animate-pulse">404</h1>
            <p className="mt-4 text-2xl text-neutral-300">Page Not Found</p>
        </div>
    </div>
);


function App() {
    return (
        <div className="bg-black text-neutral-100 font-sans">
            <Navbar />
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/features" element={<ComingSoon />} />
                    <Route path="/pricing" element={<ComingSoon />} />
                    <Route path="/affiliates" element={<ComingSoon />} />
                    <Route path="/about" element={<ComingSoon />} />
                    <Route path="/contact" element={<ComingSoon />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
            <Footer />
        </div>
    );
}

export default App;
