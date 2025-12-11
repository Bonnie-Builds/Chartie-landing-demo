import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Play, Database, Zap, MessageSquare } from "lucide-react";
import { useState, useEffect } from "react";
import { HeroAnimation } from "../components/three";

// --- Components ---

const TypewriterInput = () => {
  const phrases = [
    "Visualize Q3 revenue trends by region...",
    "Extract emails from these PDFs...",
    "Forecast inventory for next month...",
    "Identify outliers in customer churn...",
  ];
  const [currentPhrase, setCurrentPhrase] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    const cursorInterval = setInterval(() => setCursorVisible((v) => !v), 500);
    return () => clearInterval(cursorInterval);
  }, []);

  useEffect(() => {
    const typingSpeed = isDeleting ? 30 : 60;
    const pauseTime = 2000;

    const type = () => {
      const fullPhrase = phrases[phraseIndex];
      
      if (!isDeleting && currentPhrase === fullPhrase) {
        setTimeout(() => setIsDeleting(true), pauseTime);
        return;
      }

      if (isDeleting && currentPhrase === "") {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
        return;
      }

      setCurrentPhrase((prev) =>
        isDeleting ? prev.slice(0, -1) : fullPhrase.slice(0, prev.length + 1)
      );
    };

    const timer = setTimeout(type, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentPhrase, isDeleting, phraseIndex]);

  return (
    <div className="relative w-full max-w-lg mx-auto mb-8">
      <div className="absolute inset-0 bg-accent/20 blur-xl rounded-full" />
      <div className="relative glass rounded-full flex items-center px-6 py-4 border border-white/10 shadow-2xl">
        <MessageSquare className="w-5 h-5 text-accent mr-3 shrink-0" />
        <span className="text-lg text-white font-medium font-mono min-h-[28px] flex items-center">
          {currentPhrase}
          <span
            className={`w-0.5 h-5 bg-accent ml-1 inline-block ${
              cursorVisible ? "opacity-100" : "opacity-0"
            }`}
          />
        </span>
      </div>
    </div>
  );
};

const FloatingDashboard = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 100]);
  const rotateX = useTransform(scrollY, [0, 500], [0, 5]);

  return (
    <motion.div
      style={{ y, rotateX, perspective: 1000 }}
      className="relative w-full max-w-6xl mx-auto mt-12 perspective-1000 hidden md:block"
    >
        {/* Glow behind dashboard */}
      <div className="absolute -inset-10 bg-accent/20 blur-[100px] -z-10 rounded-full opacity-50" />
      
      <motion.div 
        initial={{ y: 100, opacity: 0, rotateX: 20 }}
        animate={{ y: 0, opacity: 1, rotateX: 0 }}
        transition={{ duration: 1, delay: 0.4, type: "spring" }}
        className="glass rounded-xl border border-white/10 overflow-hidden shadow-2xl shadow-black/50"
      >
        {/* Browser Chrome */}
        <div className="h-10 bg-[#0A0C10]/80 border-b border-white/5 flex items-center px-4 gap-2 backdrop-blur-md">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/30" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/30" />
            <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/30" />
          </div>
          <div className="ml-4 flex-1 max-w-md mx-auto">
             <div className="h-6 bg-white/5 rounded-md flex items-center justify-center text-[10px] text-muted-foreground font-mono">
                charty.ai/workspace/revenue-analysis
             </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 h-[600px] bg-[#050505]">
          
          {/* Sidebar (AI Chat) */}
          <div className="hidden lg:flex col-span-3 border-r border-white/5 flex-col bg-[#0A0C10]">
            <div className="p-4 border-b border-white/5">
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Active Agent</div>
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                        <Zap className="w-4 h-4 text-accent" />
                    </div>
                    <div>
                        <div className="text-sm font-medium text-white">Data Analyst</div>
                        <div className="text-[10px] text-green-400 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                            Online
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex-1 p-4 space-y-4 overflow-hidden">
                <div className="bg-white/5 rounded-lg p-3 text-sm text-gray-300">
                    I've analyzed the Q3 data. Revenue is up 24% YoY, driven primarily by the APAC expansion.
                </div>
                <div className="flex justify-end">
                    <div className="bg-accent/10 border border-accent/20 rounded-lg p-3 text-sm text-white max-w-[85%]">
                        Show me the breakdown by product category.
                    </div>
                </div>
                <div className="bg-white/5 rounded-lg p-3 text-sm text-gray-300">
                    <p className="mb-2">Here is the category breakdown:</p>
                    <div className="h-24 bg-black/40 rounded border border-white/5 relative overflow-hidden">
                         {/* Mini chart sim */}
                         <div className="absolute bottom-0 left-2 w-4 h-12 bg-accent/40 rounded-t-sm" />
                         <div className="absolute bottom-0 left-8 w-4 h-16 bg-accent/60 rounded-t-sm" />
                         <div className="absolute bottom-0 left-14 w-4 h-8 bg-accent/30 rounded-t-sm" />
                         <div className="absolute bottom-0 left-20 w-4 h-20 bg-accent rounded-t-sm" />
                    </div>
                </div>
            </div>
            <div className="p-4 border-t border-white/5">
                <div className="h-10 bg-white/5 rounded-lg border border-white/10 flex items-center px-3 text-sm text-muted-foreground">
                    Ask a follow-up...
                </div>
            </div>
          </div>

          {/* Main Content (Sheet & Vis) */}
          <div className="col-span-1 lg:col-span-9 p-6 overflow-hidden relative">
             {/* Toolbar */}
             <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-accent/10 border border-accent/20 rounded text-accent text-sm font-medium">
                    <Database className="w-4 h-4" />
                    <span>Connected: Stripe + Hubspot</span>
                </div>
                <div className="h-6 w-px bg-white/10" />
                <div className="text-sm text-muted-foreground">Last synced: 2 mins ago</div>
             </div>

             {/* Visual Grid */}
             <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-5 bg-[#0A0C10] border border-white/5 rounded-xl">
                    <div className="text-sm text-muted-foreground mb-1">Total Revenue</div>
                    <div className="text-2xl font-bold text-white mb-4">$1,245,300</div>
                    <div className="h-32 w-full relative">
                        {/* Area Chart Simulation */}
                        <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 300 128">
                            <path d="M0,100 C50,80 100,90 150,60 S250,20 300,10 L300,128 L0,128 Z" fill="url(#gradient)" opacity="0.2" />
                            <path d="M0,100 C50,80 100,90 150,60 S250,20 300,10" fill="none" stroke="#007AFF" strokeWidth="2" />
                            <defs>
                                <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" stopColor="#007AFF" />
                                    <stop offset="100%" stopColor="#007AFF" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                </div>
                <div className="p-5 bg-[#0A0C10] border border-white/5 rounded-xl">
                    <div className="text-sm text-muted-foreground mb-1">Active Users</div>
                    <div className="text-2xl font-bold text-white mb-4">45,231</div>
                    <div className="h-32 w-full flex items-end justify-between gap-2">
                        {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                            <div key={i} className="w-full bg-white/5 rounded-t-sm relative group">
                                <div 
                                    className="absolute bottom-0 left-0 right-0 bg-accent/80 rounded-t-sm transition-all duration-500" 
                                    style={{ height: `${h}%` }} 
                                />
                            </div>
                        ))}
                    </div>
                </div>
             </div>

             {/* Data Grid Simulation */}
             <div className="border border-white/5 rounded-xl overflow-hidden bg-[#0A0C10]">
                <div className="grid grid-cols-5 bg-white/5 border-b border-white/5 text-xs font-medium text-gray-400">
                    <div className="p-3">Customer</div>
                    <div className="p-3">Plan</div>
                    <div className="p-3">Status</div>
                    <div className="p-3 text-right">MRR</div>
                    <div className="p-3 text-right">Growth</div>
                </div>
                {[1, 2, 3, 4, 5].map((row) => (
                    <div key={row} className="grid grid-cols-5 border-b border-white/5 text-sm text-gray-300 hover:bg-white/5 transition-colors">
                        <div className="p-3 flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-white/10" />
                            <span>Acme Corp {row}</span>
                        </div>
                        <div className="p-3"><span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 text-xs">Enterprise</span></div>
                        <div className="p-3 text-green-400 text-xs">Active</div>
                        <div className="p-3 text-right font-mono">$2,400</div>
                        <div className="p-3 text-right text-green-400">+12%</div>
                    </div>
                ))}
             </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center pt-48 pb-20 overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
         {/* Deep Background */}
        <div className="absolute inset-0 bg-[#050505]" />
        
        {/* Radial Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[600px] bg-blue-900/10 blur-[120px] rounded-full mix-blend-screen pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/5 blur-[100px] rounded-full pointer-events-none" />
        
        {/* 3D Neural Nexus Animation */}
        <HeroAnimation />
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none" />
        <div 
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{ 
                backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)', 
                backgroundSize: '40px 40px' 
            }} 
        />
      </div>

      <div className="container relative z-10 px-4 flex flex-col items-center">
        
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-xs font-medium text-gray-300 hover:border-accent/50 hover:text-white transition-all duration-300 cursor-default hover:bg-white/10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            <span>SOC2 Type II Certified</span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-center leading-[1.1] mb-8 max-w-5xl text-white"
        >
          Your Google Sheets, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#007AFF] to-[#60A5FA] drop-shadow-[0_0_30px_rgba(0,122,255,0.3)]">
            Now with Superpowers
          </span>
        </motion.h1>

        {/* Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-400 text-center max-w-2xl mb-10 leading-relaxed font-light"
        >
          Automate data extraction, derive deep insights, and run powerful workflows using plain English. Stop wrestling with formulas.
        </motion.p>

        {/* Interactive Input Simulation */}
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.5, delay: 0.3 }}
           className="w-full"
        >
            <TypewriterInput />
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-16"
        >
          <button className="group relative px-8 py-4 rounded-full bg-white text-black font-semibold text-lg hover:scale-105 transition-transform duration-200 shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] cursor-pointer">
            <span className="relative z-10 flex items-center gap-2">
              Start Automating for Free <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
          
          <button className="group px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-semibold text-lg hover:bg-white/10 transition-colors backdrop-blur-sm flex items-center gap-2 cursor-pointer">
            <Play className="w-5 h-5 fill-current" />
            View Interactive Demo
          </button>
        </motion.div>

        {/* Trust */}
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col items-center gap-4 mb-12"
        >
            <p className="text-sm text-muted-foreground">Trusted by operations teams at 500+ companies</p>
            <div className="flex items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                {/* Simple text logos for demo */}
                <span className="font-bold text-lg">TechCorp</span>
                <span className="font-bold text-lg">GrowthCo</span>
                <span className="font-bold text-lg">FinServe</span>
                <span className="font-bold text-lg">ScaleUp</span>
            </div>
        </motion.div>

        {/* 3D Dashboard Mockup */}
        <FloatingDashboard />

      </div>
    </section>
  );
}
