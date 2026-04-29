import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Bot, Image, FileText, Group, Target, Award, Zap } from 'lucide-react';

const Hero = () => (
    <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden bg-black">
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-10"></div>
        <div 
            className="absolute inset-0 w-full h-full bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url('https://images.pexels.com/photos/17485706/pexels-photo-17485706.png?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940')` }}
        ></div>
         <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-gradient-to-bl from-fuchsia-600/50 to-transparent rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-gradient-to-tr from-sky-600/40 to-transparent rounded-full blur-3xl animate-pulse delay-500"></div>

        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative z-20 container mx-auto px-4"
        >
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase text-white">
                The <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400">Everything</span> AI
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-neutral-300">
                Megsy is a premium, all-in-one AI hub for creators and professionals. A futuristic, elite digital workstation designed for maximum creativity and productivity.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="px-8 py-4 w-full sm:w-auto text-lg font-semibold text-white bg-gradient-to-r from-orange-500 via-red-500 to-red-600 rounded-full hover:scale-105 shadow-[0_0_30px_rgba(255,100,0,0.6)] transition-all duration-300 flex items-center justify-center gap-2">
                    Start For Free <ArrowRight size={20} />
                </button>
                <button className="px-8 py-4 w-full sm:w-auto text-lg font-semibold text-white bg-white/[0.05] border border-white/10 rounded-full hover:bg-white/10 backdrop-blur-lg transition-colors duration-300">
                    How it Works
                </button>
            </div>
        </motion.div>
    </section>
);

const FeatureCard = ({ icon: Icon, title, description }) => (
    <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="rounded-3xl p-8 border border-white/[0.07] bg-white/[0.02] backdrop-blur-xl hover:border-white/20 transition-all duration-300 transform hover:-translate-y-2 h-full flex flex-col"
    >
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
            <Icon className="text-white w-8 h-8" />
        </div>
        <h3 className="mt-6 text-2xl font-bold text-white">{title}</h3>
        <p className="mt-2 text-neutral-400 flex-grow">{description}</p>
    </motion.div>
);

const Features = () => (
    <section className="py-24 md:py-32 bg-neutral-950">
        <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-5xl md:text-6xl font-black tracking-tight text-white uppercase">
                    AI Creative <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-400">Suite</span>
                </h2>
                <p className="mt-4 text-lg text-neutral-400">
                    A unified set of powerful tools to assist you in any creative or professional task, from ideation to final execution.
                </p>
            </div>
            <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <FeatureCard 
                    icon={Bot} 
                    title="Megsy Chat"
                    description="A fluid conversational interface with support for multiple leading LLMs, featuring real-time code highlighting, markdown rendering, and persistent memory for context-aware conversations."
                />
                <FeatureCard 
                    icon={Image} 
                    title="Image & Video Forge"
                    description="Integrated interfaces for cutting-edge text-to-image and text-to-video generation. Bring your concepts to life with models like Sora, Kling, and more, directly within your workflow."
                />
                <FeatureCard 
                    icon={FileText}
                    title="Megsy Engine"
                    description="A comprehensive file processing system. Upload, analyze, and manage documents, images, and datasets. Extract insights, get summaries, and transform data with powerful AI models."
                />
            </div>
        </div>
    </section>
);

const Modes = () => (
    <section className="py-24 md:py-32 bg-black">
         <div className="container mx-auto px-4">
             <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-5xl md:text-6xl font-black tracking-tight text-white uppercase">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-300">Dual-Mode</span> Operation
                </h2>
                <p className="mt-4 text-lg text-neutral-400">
                    Megsy operates in two distinct modes, providing a structured workflow from high-level planning to hands-on execution.
                </p>
            </div>
            <div className="mt-16 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                <motion.div
                     initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                >
                    <h3 className="flex items-center gap-3 text-3xl font-bold text-white mb-4">
                        <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center"><Target className="w-6 h-6 text-sky-400" /></div>
                        Plan Mode
                    </h3>
                    <p className="text-neutral-300 text-lg mb-6">Think of it as your AI consultant. It analyzes your request, asks clarifying questions to understand the full scope, and then structures a detailed project plan. No work begins until the strategy is perfect.</p>
                    <ul className="space-y-3 text-neutral-400">
                        <li className="flex items-center gap-3"><Zap size={18} className="text-sky-400" /> Deconstructs complex requests.</li>
                        <li className="flex items-center gap-3"><Zap size={18} className="text-sky-400" /> Establishes clear goals and deliverables.</li>
                        <li className="flex items-center gap-3"><Zap size={18} className="text-sky-400" /> Allows for user feedback before execution.</li>
                    </ul>
                </motion.div>
                <motion.div 
                    className="w-full h-80 lg:h-96 rounded-3xl overflow-hidden mt-8 lg:mt-0"
                     initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                >
                    <img src="https://images.pexels.com/photos/14314636/pexels-photo-14314636.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Plan Mode Illustration" className="w-full h-full object-cover" />
                </motion.div>
            </div>
             <div className="mt-16 lg:mt-24 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                 <motion.div 
                    className="w-full h-80 lg:h-96 rounded-3xl overflow-hidden mt-8 lg:mt-0 lg:order-last"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                >
                    <img src="https://images.pexels.com/photos/17485741/pexels-photo-17485741.png?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Work Mode Illustration" className="w-full h-full object-cover" />
                </motion.div>
                <motion.div
                    className="lg:order-first"
                     initial={{ opacity: 0, x: 50 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true, amount: 0.3 }}
                     transition={{ duration: 0.7, ease: 'easeOut' }}
                >
                    <h3 className="flex items-center gap-3 text-3xl font-bold text-white mb-4">
                         <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center"><Group className="w-6 h-6 text-fuchsia-400" /></div>
                        Work Mode
                    </h3>
                    <p className="text-neutral-300 text-lg mb-6">The execution layer. Once the plan is approved, the AI gets to work. It performs tasks, generates files, writes code, and builds components, turning the strategic plan into tangible output.</p>
                    <ul className="space-y-3 text-neutral-400">
                        <li className="flex items-center gap-3"><Zap size={18} className="text-fuchsia-400" /> Generates code, content, and assets.</li>
                        <li className="flex items-center gap-3"><Zap size={18} className="text-fuchsia-400" /> Provides real-time progress updates.</li>
                        <li className="flex items-center gap-3"><Zap size={18} className="text-fuchsia-400" /> Integrates seamlessly with your existing tools.</li>
                    </ul>
                </motion.div>
            </div>
        </div>
    </section>
)


const AffiliateSection = () => (
    <section className="py-24 md:py-32 bg-neutral-950">
        <div className="container mx-auto px-4">
            <div className="relative rounded-3xl p-10 md:p-16 overflow-hidden bg-gradient-to-r from-violet-900/50 via-fuchsia-900/50 to-pink-900/50 border border-white/10">
                 <div className="absolute inset-0 bg-black/30 backdrop-blur-lg"></div>
                <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
                    <div>
                         <div className="inline-flex items-center gap-2 px-4 py-1 mb-4 text-sm font-medium text-emerald-300 bg-emerald-500/10 rounded-full border border-emerald-500/20">
                            <Award size={16} /> Affiliate Program
                          </div>
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Partner with Megsy. <br/> Grow with AI.</h2>
                        <p className="mt-4 text-lg text-neutral-300 max-w-lg">Join our affiliate ecosystem and earn a 20% lifetime commission on every referral. Get access to a dedicated dashboard, automated tracking, and all the resources you need to succeed.</p>
                    </div>
                    <div className='flex items-center justify-center md:justify-end'>
                         <button className="px-8 py-4 text-lg font-semibold text-black bg-white rounded-full hover:scale-105 shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all duration-300 flex items-center gap-2">
                            Become a Partner <ArrowRight size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const Home = () => {
    return (
        <div>
            <Hero />
            <Features />
            <Modes />
            <AffiliateSection />
            {/* Final CTA could be anoter component */}
        </div>
    );
};

export default Home;
