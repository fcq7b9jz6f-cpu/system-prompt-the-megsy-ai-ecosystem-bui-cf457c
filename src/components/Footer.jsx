import React from 'react';
import { NavLink } from 'react-router-dom';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const footerSections = [
        {
            title: 'Platform',
            links: [
                { text: 'Features', href: '/features' },
                { text: 'Pricing', href: '/pricing' },
                { text: 'Megsy Chat', href: '/chat' },
                { text: 'Image Forge', href: '/forge' },
            ],
        },
        {
            title: 'Company',
            links: [
                { text: 'About Us', href: '/about' },
                { text: 'Careers', href: '/careers' },
                { text: 'Blog', href: '/blog' },
                { text: 'Contact', href: '/contact' },
            ],
        },
        {
            title: 'Resources',
            links: [
                { text: 'Documentation', href: '/docs' },
                { text: 'API Status', href: '/status' },
                { text: 'Support', href: '/support' },
            ],
        },
         {
            title: 'Legal',
            links: [
                { text: 'Privacy Policy', href: '/privacy' },
                { text: 'Terms of Service', href: '/terms' },
            ],
        },
    ];

    return (
        <footer className="bg-neutral-950/50 border-t border-white/10 text-neutral-400">
            <div className="container mx-auto px-4 py-16 md:py-24 grid grid-cols-2 md:grid-cols-5 gap-8">
                <div className="col-span-2 md:col-span-1 mb-8 md:mb-0">
                     <NavLink to="/" className="flex items-center gap-2 mb-4">
                         <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M50 0L100 28.8675V86.6025L50 115.47L0 86.6025V28.8675L50 0Z" fill="url(#paint0_linear_1_2)"/><defs><linearGradient id="paint0_linear_1_2" x1="50" y1="0" x2="50" y2="115.47" gradientUnits="userSpaceOnUse"><stop stop-color="#9333EA"/><stop offset="1" stop-color="#E933A9"/></linearGradient></defs></svg>
                        <span className="text-2xl font-bold tracking-tighter text-white">Megsy</span>
                    </NavLink>
                     <p className="text-sm text-neutral-500 max-w-xs">
                        The all-in-one Artifical Intelligence platform for creators and professionals.
                    </p>
                </div>

                {footerSections.map((section) => (
                    <div key={section.title}>
                        <h3 className="font-semibold text-white mb-4">{section.title}</h3>
                        <ul className="space-y-3">
                            {section.links.map((link) => (
                                <li key={link.text}>
                                    <NavLink to={link.href} className="text-sm hover:text-white transition-colors">
                                        {link.text}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="border-t border-white/10 py-6">
                 <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm">
                    <p>&copy; {currentYear} Megsy AI. All rights reserved.</p>
                    {/* <div className="flex gap-4 mt-4 md:mt-0"> Socials </div> */}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
