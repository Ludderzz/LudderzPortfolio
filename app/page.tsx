// app/page.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Server, Wrench, Bot, X, Disc3, Terminal as TermIcon, ShieldCheck, MessageSquare, Activity } from 'lucide-react';

// --- UTILITY: MOUSE PARALLAX HOOK ---
const useMouseParallax = (strength = 25) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      if (!ref.current) return;
      const { clientX, clientY } = event;
      const { width, height, left, top } = ref.current.getBoundingClientRect();

      const centerX = left + width / 2;
      const centerY = top + height / 2;

      const offsetX = ((clientX - centerX) / width) * strength;
      const offsetY = ((clientY - centerY) / height) * strength;

      setPosition({ x: offsetX, y: offsetY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [strength]);

  return { ref, style: { transform: `translate(${position.x}px, ${position.y}px)` } };
};

// --- DATA ---
const projects = [
  {
    title: 'TrueDraw Tech',
    desc: 'Cryptographic draw verification engine. Fairness, audited.',
    tech: ['Next.js', 'TS', 'Node', 'Crypto'],
    link: 'https://github.com/Ludderzz/TrueDrawTech',
  },
  {
    title: 'Project Argus',
    desc: 'High-performance Minecraft telemetry and anti-cheat DATA website core.',
    tech: ['Java', 'Spigot', 'NMS', 'Docker'],
    link: 'https://github.com/Ludderzz/Demo-anticheat-data-analytic-',
  },
  {
    title: 'Webex Autos',
    desc: 'Garage management platform for workflow automation.',
    tech: ['TS', 'Postgres', 'React', 'Vite'],
    link: 'https://github.com/Ludderzz/webex-autos',
  },
  {
    title: 'WebcircuitUK',
    desc: 'A local business that helps people get online',
    tech: ['TS', 'Postgres', 'React', 'Vite'],
    link: 'https://github.com/Ludderzz/webcircuit',
  },
    {
    title: 'First Demo Detectors for Minecraft',
    desc: 'These are demos of what I have made, this is a first time project for me',
    tech: ['Java', 'Spigot', 'NMS'],
    link: 'https://github.com/Ludderzz/DEMODETECTION/',
  },
];

export default function LudderzPortfolio() {
  const [isDiscordOpen, setIsDiscordOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [activeSection, setActiveSection] = useState(0);
  const [logs, setLogs] = useState<string[]>([
    'SYSTEM INITIALIZED v2.6.4',
    'TYPE "help" TO VIEW AVAILABLE COMMANDS.',
  ]);

  const parallaxProps = useMouseParallax(25);

  // Scroll Progress Hooks for Custom Telemetry Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Track active section based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 3;
      const heroEl = document.getElementById('hero');
      const projectsEl = document.getElementById('projects');
      const galleryEl = document.getElementById('gallery');
      const metricsEl = document.getElementById('metrics');
      const aboutEl = document.getElementById('about');
      const discordEl = document.getElementById('discord');

      const positions = [
        heroEl?.offsetTop || 0,
        projectsEl?.offsetTop || 0,
        galleryEl?.offsetTop || 0,
        metricsEl?.offsetTop || 0,
        aboutEl?.offsetTop || 0,
        discordEl?.offsetTop || 0,
      ];

      for (let i = positions.length - 1; i >= 0; i--) {
        if (scrollPos >= positions[i]) {
          setActiveSection(i);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    let response = '';

    switch (cmd) {
      case 'help':
        response = 'COMMANDS: help, stack, metrics, discord, location, clear, car';
        break;
      case 'stack':
        response = 'STACK: Next.js, TypeScript, Tailwind, Node.js, Supabase, Java (Spigot/NMS), Docker';
        break;
      case 'metrics':
        response = 'METRICS: 1000+ Atlas Cases (76% Accuracy), 550+ Mutes Handled, 70+ GitHub Repos';
        break;
      case 'discord':
        response = 'DISCORD HANDLE: ludderz';
        break;
      case 'car':
        response = 'Ford Focus ST225';
        break;
      case 'location':
        response = 'LOCATION: UK';
        break;
      case 'clear':
        setLogs([]);
        setInputVal('');
        return;
      default:
        response = `COMMAND NOT RECOGNIZED: "${cmd}". TYPE "help" FOR OPTIONS.`;
    }

    setLogs((prev) => [...prev, `> ${inputVal}`, response]);
    setInputVal('');
  };

  return (
    <main className="min-h-screen bg-[#080808] text-zinc-100 selection:bg-[#ff5500] selection:text-black overflow-x-hidden relative pt-9">
      
      {/* Completely Hide Default Scrollbar */}
      <style jsx global>{`
        ::-webkit-scrollbar {
          display: none;
        }
        html {
          scrollbar-width: none;
        }
      `}</style>

      {/* --- CUSTOM VERTICAL SCROLL NAVIGATION --- */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col items-center gap-4 bg-black/60 backdrop-blur-md border border-zinc-800 p-3 rounded-full">
        {[
          { id: 'hero', label: '01 / SYSTEM_INIT' },
          { id: 'projects', label: '02 / PROJECTS' },
          { id: 'gallery', label: '03 / GARAGE_SPECS' },
          { id: 'metrics', label: '04 / COMMUNITY_METRICS' },
          { id: 'about', label: '05 / PROFILE' },
          { id: 'discord', label: '06 / DIRECT_COMM' },
        ].map((item, idx) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className="group relative flex items-center justify-center p-2 focus:outline-none"
            title={item.label}
          >
            <div 
              className={`transition-all duration-300 rounded-full ${
                activeSection === idx 
                  ? 'w-3 h-3 bg-[#ff5500] shadow-[0_0_12px_#ff5500]' 
                  : 'w-2 h-2 bg-zinc-700 hover:bg-zinc-400'
              }`}
            />
            {/* Tooltip on hover */}
            <span className="absolute right-8 px-2 py-1 bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-300 uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              {item.label}
            </span>
          </button>
        ))}
      </div>

      {/* Fixed Top Telemetry / Terminal Trigger Bar */}
      <div className="fixed top-0 left-0 right-0 bg-[#ff5500] text-black font-mono text-xs font-black py-2 px-6 uppercase tracking-widest flex justify-between items-center z-50 shadow-md">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 bg-black rounded-full animate-ping" />
          OPERATOR: LUDDERZ // UK
        </span>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-block bg-black text-[#ff5500] text-[10px] px-2 py-0.5 rounded animate-pulse font-mono tracking-wider">
            // TRY ME
          </span>
          <button 
            onClick={() => setTerminalOpen(!terminalOpen)}
            className="bg-black text-[#ff5500] px-3 py-1 text-xs uppercase tracking-wider hover:bg-zinc-900 transition-colors flex items-center gap-1.5 font-bold cursor-pointer"
          >
            <TermIcon className="w-3.5 h-3.5" /> {terminalOpen ? 'CLOSE_TERMINAL' : 'OPEN_TERMINAL'}
          </button>
        </div>
      </div>

      {/* Scroll Progress Telemetry Bar */}
      <motion.div 
        className="fixed top-[37px] left-0 right-0 h-[2px] bg-[#ff5500] z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Interactive Terminal Drawer */}
      {terminalOpen && (
        <section className="fixed top-[39px] left-0 right-0 bg-black/95 backdrop-blur-md border-b border-zinc-800 p-6 font-mono text-sm z-40 shadow-2xl">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center pb-3 mb-3 border-b border-zinc-900 text-xs text-zinc-500">
              <span>INTERACTIVE KERNEL v2.6 // TYPE COMMANDS</span>
              <span className="text-[#ff5500]">SESSION ACTIVE</span>
            </div>
            <div className="space-y-2 mb-4 max-h-40 overflow-y-auto text-xs text-zinc-300">
              {logs.map((log, idx) => (
                <div key={idx} className={log.startsWith('>') ? 'text-[#ff5500]' : ''}>{log}</div>
              ))}
            </div>
            <form onSubmit={handleCommand} className="flex items-center gap-2 border border-zinc-800 bg-zinc-950 p-2">
              <span className="text-[#ff5500] font-bold">&gt;</span>
              <input 
                type="text" 
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Type a command (try 'stack', 'metrics', 'discord')..."
                className="bg-transparent w-full focus:outline-none text-zinc-100 font-mono text-xs"
                autoFocus
              />
            </form>
          </div>
        </section>
      )}

      {/* --- HERO SECTION WITH BG PIC & PARALLAX --- */}
      <header id="hero" className="relative min-h-[90vh] w-full flex flex-col justify-end p-6 md:p-12 lg:p-20 isolate">
        
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: 'url(/st_bg.jpg)',
            filter: 'brightness(0.4) saturate(0.9) contrast(1.1)'
          }}
        />
        <div className="absolute inset-0 z-0 bg-radial-gradient from-transparent via-[#080808]/50 to-[#080808]" />

        {/* Load-in animated container for text */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="relative z-10 max-w-7xl"
        >
          <div className="font-mono text-sm text-[#ff5500] tracking-widest uppercase mb-6 border border-[#ff5500]/30 bg-black/50 px-4 py-1 inline-block">
            SYSTEM: ONLINE // FULL-STACK DEV
          </div>
          
          {/* INTERACTIVE MOUSE MOVE WORDS */}
          <div ref={parallaxProps.ref} className="transition-transform duration-100 ease-out will-change-transform">
            <h1 className="text-[11vw] md:text-[140px] font-black tracking-tighter uppercase leading-[0.85] drop-shadow-2xl">
              <span className="block">BUILDING</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-400">HEAVY STUFF</span>
              <span className="block text-[#ff5500]">THAT WORKS.</span>
            </h1>
          </div>
          
          <p className="mt-10 max-w-xl text-zinc-400 text-base md:text-lg leading-relaxed bg-[#080808]/50 p-4 border-l-2 border-[#ff5500]">
            I’m <span className='text-white font-semibold'>Ludderz</span>. Developer, systems tinkerer, and Ford ST enthusiast based in the UK. I build high-performance applications and tear down engines. Zero fluff, pure output.
          </p>

          <motion.div 
            className="flex gap-4 mt-12 font-mono text-xs uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
             <a href="#projects" className="bg-[#ff5500] text-black px-6 py-3 font-bold hover:bg-white transition-colors">View Projects</a>
             <button 
               onClick={() => setIsDiscordOpen(true)}
               className="bg-zinc-800 border border-zinc-700 text-white px-6 py-3 hover:bg-zinc-700 transition-colors flex items-center gap-2 cursor-pointer"
             >
                <Disc3 size={16} className='text-[#ff5500]'/> Discord
             </button>
          </motion.div>
        </motion.div>
      </header>

      {/* --- SECTIONS SPACER --- */}
      <div className="space-y-24 md:space-y-32 py-24 md:py-32">

        {/* --- PROJECTS SECTION --- */}
        <section id="projects" className="px-6 md:p-12 lg:p-20 max-w-7xl mx-auto border border-zinc-900 bg-zinc-950/50">
          <div className="flex items-center justify-between mb-16 pb-8 border-b border-zinc-800">
            <h2 className="font-mono text-sm tracking-widest uppercase text-zinc-400">01 / ACTIVE_PROJECTS</h2>
            <Server className="w-6 h-6 text-[#ff5500]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((p, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: i * 0.1 }}
                className="group bg-[#080808] border border-zinc-800 p-8 md:p-10 flex flex-col justify-between hover:border-[#ff5500]/50 transition-colors"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-3xl md:text-4xl font-bold tracking-tight uppercase group-hover:text-[#ff5500] transition-colors">{p.title}</h3>
                    <a href={p.link} target="_blank" rel="noreferrer" className="text-zinc-600 group-hover:text-[#ff5500] transition-colors">
                      <ArrowUpRight className="w-7 h-7" />
                    </a>
                  </div>
                  <p className="text-zinc-400 mb-8 leading-relaxed text-sm md:text-base">{p.desc}</p>
                </div>
                <div className="flex flex-wrap gap-2 pt-6 border-t border-zinc-800">
                  {p.tech.map(t => (
                    <span key={t} className="font-mono text-xs bg-zinc-900 text-zinc-300 px-3 py-1 border border-zinc-700">{t}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* --- GARAGE SPECS / CAR GALLERY SECTION --- */}
        <section id="gallery" className="px-6 md:p-12 lg:p-20 max-w-7xl mx-auto border border-zinc-900 bg-zinc-950/50">
          <div className="flex items-center justify-between mb-12 pb-8 border-b border-zinc-800">
            <div>
              <h2 className="font-mono text-sm tracking-widest uppercase text-zinc-400">02 / GARAGE_SPECS</h2>
              <p className="text-2xl md:text-3xl font-black uppercase tracking-tight mt-2 text-white">Focus ST225 // Electric Orange</p>
            </div>
            <Wrench className="w-6 h-6 text-[#ff5500]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="space-y-4"
            >
              <div className="overflow-hidden border border-zinc-800 bg-[#080808] group relative">
                <img 
                  src="/car1.jpeg" 
                  alt="Ford Focus ST225 Front Quarter View" 
                  className="w-full h-[320px] md:h-[380px] object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 font-mono text-xs text-[#ff5500]">
                  // FIG 01: FRONT_QUARTER_PROFILE
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="space-y-4"
            >
              <div className="overflow-hidden border border-zinc-800 bg-[#080808] group relative">
                <img 
                  src="/car2.jpeg" 
                  alt="Ford Focus ST225 Rear View" 
                  className="w-full h-[320px] md:h-[380px] object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 font-mono text-xs text-[#ff5500]">
                  // FIG 02: REAR_EXHAUST_SETUP
                </div>
              </div>
            </motion.div>
          </div>

          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-xs">
            <div className="bg-[#080808] border border-zinc-800 p-4">
              <span className="text-zinc-500 block mb-1">ENGINE</span>
              <span className="text-white font-bold">2.5L 5-Cylinder Turbo</span>
            </div>
            <div className="bg-[#080808] border border-zinc-800 p-4">
              <span className="text-zinc-500 block mb-1">EXTERIOR</span>
              <span className="text-white font-bold">Electric Orange</span>
            </div>
            <div className="bg-[#080808] border border-zinc-800 p-4">
              <span className="text-zinc-500 block mb-1">TUNING</span>
              <span className="text-white font-bold">Dreamscience iMap</span>
            </div>
            <div className="bg-[#080808] border border-zinc-800 p-4">
              <span className="text-zinc-500 block mb-1">EXHAUST</span>
              <span className="text-white font-bold">Milltek / Decat</span>
            </div>
          </div>
        </section>

        {/* --- COMMUNITY & MODERATION METRICS SECTION (NEW) --- */}
        <section id="metrics" className="px-6 md:p-12 lg:p-20 max-w-7xl mx-auto border border-zinc-900 bg-zinc-950/50">
          <div className="flex items-center justify-between mb-12 pb-8 border-b border-zinc-800">
            <div>
              <h2 className="font-mono text-sm tracking-widest uppercase text-zinc-400">03 / COMMUNITY_METRICS</h2>
              <p className="text-2xl md:text-3xl font-black uppercase tracking-tight mt-2 text-white">Network Oversight & Enforcement Track Record</p>
            </div>
            <ShieldCheck className="w-6 h-6 text-[#ff5500]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono">
            {/* Stat Card 1: Bans */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#080808] border border-zinc-800 p-8 flex flex-col justify-between hover:border-[#ff5500]/50 transition-colors"
            >
              <div>
                <div className="text-zinc-500 text-xs uppercase tracking-widest mb-4 flex items-center justify-between">
                  <span>ACTIVE ENFORCEMENT</span>
                  <ShieldCheck className="w-4 h-4 text-[#ff5500]" />
                </div>
                <div className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-2">200+</div>
                <div className="text-xs text-[#ff5500] tracking-wider mb-6">BANS ISSUED</div>
              </div>
              <div className="border-t border-zinc-900 pt-4 text-xs text-zinc-400">
                Logged and processed over a concentrated <span className="text-white font-bold">2-week window</span> of active review.
              </div>
            </motion.div>
            {/* Stat Card 1: Atlas */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#080808] border border-zinc-800 p-8 flex flex-col justify-between hover:border-[#ff5500]/50 transition-colors"
            >
              <div>
                <div className="text-zinc-500 text-xs uppercase tracking-widest mb-4 flex items-center justify-between">
                  <span>ATLAS VERIFICATION HYPIXEL</span>
                  <Activity className="w-4 h-4 text-[#ff5500]" />
                </div>
                <div className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-2">76%</div>
                <div className="text-xs text-[#ff5500] tracking-wider mb-6">ACCURACY RATING</div>
              </div>
              <div className="border-t border-zinc-900 pt-4 text-xs text-zinc-400">
                Validated across <span className="text-white font-bold">1,000+ total games</span> reviewed for telemetry anomalies and combat behavior.
              </div>
            </motion.div>

             <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-[#080808] border border-zinc-800 p-8 flex flex-col justify-between hover:border-[#ff5500]/50 transition-colors"
            >
              <div>
                <div className="text-zinc-500 text-xs uppercase tracking-widest mb-4 flex items-center justify-between">
                  <span>Unique housing bot reports</span>
                  <MessageSquare className="w-4 h-4 text-[#ff5500]" />
                </div>
                <div className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-2">150+</div>
                <div className="text-xs text-[#ff5500] tracking-wider mb-6">BOTS REPORTED</div>
              </div>
              <div className="border-t border-zinc-900 pt-4 text-xs text-zinc-400">
                All the bots that keep leaving and joining, gathering your housing data. GONE.
              </div>
            </motion.div>

            {/* Stat Card 2: Mutes */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-[#080808] border border-zinc-800 p-8 flex flex-col justify-between hover:border-[#ff5500]/50 transition-colors"
            >
              <div>
                <div className="text-zinc-500 text-xs uppercase tracking-widest mb-4 flex items-center justify-between">
                  <span>CHAT ENFORCEMENT</span>
                  <MessageSquare className="w-4 h-4 text-[#ff5500]" />
                </div>
                <div className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-2">550+</div>
                <div className="text-xs text-[#ff5500] tracking-wider mb-6">MUTES LOGGED</div>
              </div>
              <div className="border-t border-zinc-900 pt-4 text-xs text-zinc-400">
                Direct community moderation handling toxicity, de-escalation, and chat filtering cleanly.
              </div>
            </motion.div>

            {/* Stat Card 3: Servers Helped */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-[#080808] border border-zinc-800 p-8 flex flex-col justify-between hover:border-[#ff5500]/50 transition-colors"
            >
              <div>
                <div className="text-zinc-500 text-xs uppercase tracking-widest mb-4 flex items-center justify-between">
                  <span>ENVIRONMENT SUPPORT</span>
                  <Server className="w-4 h-4 text-[#ff5500]" />
                </div>
                <div className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-2">02</div>
                <div className="text-xs text-[#ff5500] tracking-wider mb-6">SERVERS ASSISTED</div>
              </div>
              <div className="border-t border-zinc-900 pt-4 text-xs text-zinc-400">
                Hands-on server history helping manage player bases, staff operations, and rule application.
              </div>
            </motion.div>

            {/* Stat Card 1: GitHub Repos */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#080808] border border-zinc-800 p-8 flex flex-col justify-between hover:border-[#ff5500]/50 transition-colors group"
            >
              <div>
                <div className="text-zinc-500 text-xs uppercase tracking-widest mb-4 flex items-center justify-between">
                  <span>GITHUB REPOSITORIES</span>
                  <a href="https://github.com/Ludderzz" target="_blank" rel="noreferrer" className="text-zinc-600 group-hover:text-[#ff5500] transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
                <div className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-2">70+</div>
                <div className="text-xs text-[#ff5500] tracking-wider mb-6">SHIPPED CODEBASES</div>
              </div>
              <div className="border-t border-zinc-900 pt-4 text-xs text-zinc-400">
                Full-stack apps, Java plugins, utilities, and experimental architectures.
              </div>
            </motion.div>
            
          </div>
        </section>

        {/* --- ABOUT SECTION --- */}
        <section id="about" className="px-6 md:p-12 lg:p-20 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 items-start border border-zinc-900 bg-zinc-950/50">
            <div className='lg:col-span-1 sticky top-24'>
                <h2 className="font-mono text-sm tracking-widest uppercase text-zinc-400 mb-4">04 / OPERATOR_PROFILE</h2>
                <Wrench className="w-16 h-16 text-[#ff5500] opacity-20"/>
            </div>
            
            <div className='lg:col-span-2 space-y-8 text-zinc-300 text-base md:text-lg leading-relaxed'>
                <p>
                    Operating under the handle <span className='text-white font-bold border-b-2 border-[#ff5500]'>Ludderz</span>, I am a self-taught developer based in the <span className='text-white font-semibold'>UK</span>. My focus is entirely on building efficient, scalable software solutions. I don't rely on bloated frameworks where raw code performs better.
                </p>
                <p>
                    My background combines professional web engineering with a deep-seated passion for low-level systems optimization. Whether I'm architecting a complex Next.js application or fine-tuning fuel maps on a turbocharged engine, the goal is identical: maximum performance and absolute reliability.
                </p>
                <p className='font-mono text-zinc-500 text-sm pt-8 border-t border-zinc-800'>
                    Stack preference: Strong static typing, reliable backends, containerized deployment, and coffee.
                </p>
            </div>
        </section>

        {/* --- DISCORD SECTION --- */}
        <section id="discord" className="px-6 md:p-12 lg:p-20 max-w-7xl mx-auto border border-zinc-900 bg-zinc-950/50 text-center">
            <Bot className="w-12 h-12 text-[#ff5500] mx-auto mb-8 opacity-50"/>
            <h2 className="font-mono text-sm tracking-widest uppercase text-zinc-400 mb-6">05 / DIRECT_COMM</h2>
            <p className="text-6xl md:text-8xl font-black tracking-tighter uppercase text-white mb-12">Ludderz</p>
            
            <button 
                onClick={() => setIsDiscordOpen(true)}
                className="font-mono text-sm bg-[#ff5500] text-black px-10 py-4 font-black uppercase tracking-widest hover:bg-white transition-colors cursor-pointer"
            >
                Request Discord Contact
            </button>
        </section>

      </div>

      {/* --- FOOTER --- */}
      <footer className="px-6 md:px-20 py-12 border-t border-zinc-900 text-center font-mono text-xs text-zinc-600 flex flex-col md:flex-row justify-between items-center gap-4">
        <p>© 2026 LUDDERZ. // SYSTEM IS SECURE.</p>
        <div className='flex gap-4'>
            <a href='https://github.com/Ludderzz' className='hover:text-[#ff5500]'>GITHUB</a>
        </div>
      </footer>

      {/* --- DISCORD MODAL --- */}
      {isDiscordOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/90 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#080808] border border-zinc-700 p-12 max-w-lg w-full relative shadow-[0_0_60px_-15px_rgba(255,85,0,0.3)]"
          >
            <button onClick={() => setIsDiscordOpen(false)} className="absolute top-4 right-4 text-zinc-500 hover:text-white cursor-pointer">
              <X size={24} />
            </button>
            <Disc3 className="w-16 h-16 text-[#ff5500] mb-8"/>
            <h3 className="text-4xl font-black uppercase tracking-tighter mb-4">Connect on Discord</h3>
            <p className="text-zinc-400 mb-8 text-sm leading-relaxed">
              Send a request to connect. Please include context regarding who you are and why you are reaching out. Serious inquiries only.
            </p>
            <div className="bg-zinc-900 border border-zinc-700 p-4 font-mono text-lg text-center text-white tracking-wider select-all">
              ludderz
            </div>
            <p className='text-xs text-zinc-600 mt-4 text-center'>Copy username</p>
          </motion.div>
        </div>
      )}

    </main>
  );
}