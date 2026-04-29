import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Zap } from 'lucide-react';

const NavLinks = ({ className }) => (
    <div className={`flex items-center gap-6 ${className}`}>
        <NavLink to="/features" className="text-sm font-medium text-neutral-300 hover:text-white transition-colors">Features</NavLink>
        <NavLink to="/pricing" className="text-sm font-medium text-neutral-300 hover:text-white transition-colors">Pricing</NavLink>
        <NavLink to="/affiliates" className="text-sm font-medium text-neutral-300 hover:text-white transition-colors">Affiliates</NavLink>
        <NavLink to="/about" className="text-sm font-medium text-neutral-300 hover:text-white transition-colors">About</NavLink>
    </div>
);

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const baseClasses = "fixed top-0 left-0 right-0 z-50 transition-all duration-300";
    const scrolledClasses = "py-3 bg-black/50 border-b border-white/[0.05] backdrop-blur-xl";
    const topClasses = "py-5 bg-transparent";

    return (
        <header className={`${baseClasses} ${isScrolled ? scrolledClasses : topClasses}`}>
            <div className="container mx-auto px-4 flex justify-between items-center">
                <NavLink to="/" className="flex items-center gap-2">
                    {/* <Zap className="w-7 h-7 text-fuchsia-400" /> */}
                     <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M50 0L100 28.8675V86.6025L50 115.47L0 86.6025V28.8675L50 0Z" fill="url(#paint0_linear_1_2)"/><defs><linearGradient id="paint0_linear_1_2" x1="50" y1="0" x2="50" y2="115.47" gradientUnits="userSpaceOnUse"><stop stop-color="#9333EA"/><stop offset="1" stop-color="#E933A9"/></linearGradient></defs></svg>
                    <span className="text-2xl font-bold tracking-tighter text-white">Megsy</span>
                </NavLink>

                <nav className="hidden md:flex items-center gap-8">
                    <NavLinks />
                </nav>

                <div className="hidden md:flex items-center gap-4">
                    <NavLink to="/login" className="text-sm font-medium text-neutral-300 hover:text-white transition-colors">Log In</NavLink>
                    <button className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-orange-500 to-red-500 rounded-full hover:scale-105 shadow-[0_0_20px_rgba(255,100,0,0.5)] transition-all duration-300">
                        Get Started
                    </button>
                </div>

                <div className="md:hidden">
                    <button onClick={() => setIsOpen(!isOpen)} className="text-white">
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden mt-4 pt-4 pb-6 border-t border-white/10 bg-black/80 backdrop-blur-lg">
                     <div className='flex flex-col px-4 gap-y-5'>
                        <NavLinks className="flex-col !items-start gap-4"/>
                        <div className="flex flex-col gap-4 pt-4 border-t border-white/10">
                             <NavLink to="/login" className="text-sm font-medium text-neutral-300 hover:text-white transition-colors">Log In</NavLink>
                            <button className="w-full px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-orange-500 to-red-500 rounded-full hover:scale-105 shadow-[0_0_20px_rgba(255,100,0,0.5)] transition-all duration-300">
                                Get Started
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
