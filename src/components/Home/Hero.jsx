
// import React, { useState } from 'react';
// import { Menu, X, ArrowUpRight, Play, Zap, CalendarDays } from 'lucide-react';

// const AdMotionPremiumHero = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   return (
//     <div className="min-h-screen bg-white font-sans text-slate-900 overflow-hidden relative selection:bg-[#E91E63]/20">
      
//       {/* --- BACKGROUND LAYER: IMAGE + LOGO BLUR OVERLAY --- */}
//       <div className="absolute inset-0 z-0">
//         <img 
//           src="https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2070" 
//           alt="Abstract motion" 
//           className="w-full h-full object-cover grayscale opacity-20"
//         />
//         {/* Subtle Logo-Colored Blurred Accents at Low Opacity */}
//         <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#E91E63] rounded-full blur-[200px] opacity-[0.06] -mr-96 -mt-96"></div>
//         <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-[#0083B0] rounded-full blur-[150px] opacity-[0.05] -ml-64"></div>
//         <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#FFD700] rounded-full blur-[120px] opacity-[0.04]"></div>
//       </div>

//       {/* --- SIDE BRANDING (Premium Brutalism, Lowered Opacity) --- */}
//       <div className="fixed left-0 top-0 h-full w-16 md:w-28 border-r border-gray-100 flex items-center justify-center z-40 bg-white/60 backdrop-blur-xl">
//         <h2 className="rotate-[-90deg] text-5xl md:text-7xl font-black tracking-tighter text-slate-950/5 whitespace-nowrap">
//           AD<span className="text-orange-500/10">MOTION</span>
//         </h2>
//       </div>

//       {/* --- NAVIGATION: GLASSMORPHISM --- */}
//       <nav className="fixed top-0 right-0 left-0 md:left-28 z-50 bg-white/60 backdrop-blur-lg border-b border-gray-100">
//         <div className="max-w-screen-2xl mx-auto px-6 md:px-12 flex justify-between h-20 items-center">
//           <div className="flex items-center gap-2">
//             <img src="/admotion-logo.avif" alt="AdMotion" className="h-10 w-auto" />
//             <span className="font-black text-xl uppercase tracking-tighter hidden sm:block">AdMotion</span>
//           </div>
          
//           <div className="hidden md:flex items-center gap-10">
//             {['Services', 'Portfolio', 'About'].map((item) => (
//               <a key={item} href="#" className="text-sm font-bold uppercase tracking-widest text-gray-500 hover:text-orange-500 transition-colors">
//                 {item}
//               </a>
//             ))}
//             <button className="bg-slate-950 text-white px-7 py-2.5 rounded-full text-xs font-black uppercase tracking-widest hover:bg-[#E91E63] hover:shadow-xl transition-all hover:scale-105">
//               Get Started
//             </button>
//           </div>

//           <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
//             {isMenuOpen ? <X /> : <Menu />}
//           </button>
//         </div>
//       </nav>

//       {/* --- MAIN HERO CONTENT --- */}
//       <main className="pl-16 md:pl-28 pt-28 min-h-screen flex flex-col justify-center relative z-10">
//         <div className="max-w-screen-2xl mx-auto px-6 md:px-16 w-full grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
//           {/* Left Side: Premium Editorial Typography (Reduced Size) */}
//           <div className="lg:col-span-7 space-y-10 py-16">
//             <div className="flex items-center gap-3">
//               <div className="h-[2px] w-12 bg-orange-500 animate-width"></div>
//               <p className="text-xs font-black uppercase tracking-[0.3em] text-gray-400">
//                 Digital <span className="text-slate-900">Acceleration</span>
//               </p>
//             </div>

//             <h1 className="text-5xl md:text-7xl font-black leading-[1.05] tracking-tighter text-slate-950 max-w-2xl">
//               Grow Your Business <br /> Online with <br />
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700]">
//                  Result-Driven
//               </span><br />
//               Digital Marketing
//             </h1>

//             <p className="text-gray-500 text-lg md:text-xl font-medium max-w-xl leading-relaxed">
//               We engineer powerful digital strategies to turn visibility into revenue for brands, startups, and local businesses.
//             </p>

//             <div className="flex flex-col sm:flex-row items-center gap-6 pt-6">
//                 <button className="w-full sm:w-auto flex items-center justify-center gap-3 bg-slate-950 text-white px-9 py-4.5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-orange-600 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-orange-200">
//                    Initiate Growth <Zap size={18} className="text-[#FFD700]" />
//                 </button>
//                 <button className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white text-slate-900 border border-gray-100 px-9 py-4.5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-gray-50 transition-all">
//                   <CalendarDays size={18} /> Book Free Call
//                 </button>
//             </div>

//             {/* Modular Stats Grid (Simplified for Premium feel) */}
//             <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-16 border-t border-gray-100">
//                <div className="space-y-1">
//                   <p className="text-3xl font-black text-slate-950 tracking-tight">+150%</p>
//                   <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Business Growth</p>
//                </div>
//                <div className="space-y-1">
//                   <p className="text-3xl font-black text-slate-950 tracking-tight">500+</p>
//                   <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Brands Scaled</p>
//                </div>
//                <div className="space-y-1 hidden md:block">
//                   <p className="text-3xl font-black text-slate-950 tracking-tight">28+</p>
//                   <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Experts</p>
//                </div>
//             </div>
//           </div>

//           {/* Right Side: Phone/Modular Mockup with IMAGE and Glassmorphism */}
//           <div className="lg:col-span-5 relative flex justify-center py-20 lg:py-0">
//             {/* Soft Glow based on logo Yellow */}
//             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#FFD700] rounded-full blur-[110px] opacity-10"></div>
            
//             {/* The "Modular" Dark Phone with IMAGE inside */}
//             <div className="relative w-full max-w-[340px] aspect-[9/18.5] bg-slate-950 rounded-[3.5rem] p-6 shadow-[0_60px_120px_-30px_rgba(0,0,0,0.5)] border-[10px] border-slate-900 group">
//                {/* Internal Image Layer */}
//                <div className="absolute inset-0 z-0 m-1 rounded-[3rem] overflow-hidden opacity-50 transition-opacity duration-1000 group-hover:opacity-100">
//                   <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=600" alt="Team Work" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"/>
//                   <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
//                </div>
               
//                {/* Modular Glass Content */}
//                <div className="relative z-10 space-y-6 pt-10 h-full flex flex-col justify-end">
//                   <div className="p-5 bg-white/10 backdrop-blur-lg border border-white/10 rounded-2xl flex flex-col items-center gap-3">
//                      <p className="text-white text-3xl font-black tracking-tight">+150% ROI</p>
//                      <p className="text-gray-400 text-xs font-bold uppercase tracking-widest text-center">Avg partners growth</p>
//                   </div>
//                   <div className="p-4 bg-orange-500 rounded-xl flex items-center justify-center gap-2 text-white font-bold hover:bg-[#E91E63] transition-colors shadow-2xl shadow-orange-500/20">
//                      <ArrowUpRight size={18} /> View Case Study
//                   </div>
//                </div>
//             </div>

//             {/* Floating Mini-Card (Glassmorphism) */}
//             <div className="absolute -top-10 -right-4 w-48 bg-white/80 backdrop-blur-lg p-5 rounded-2xl shadow-2xl border border-white/20 animate-bounce-slow">
//                <div className="w-full h-20 bg-slate-100/50 rounded-lg mb-4 overflow-hidden">
//                   <div className="h-full w-full bg-gradient-to-tr from-orange-500 to-[#E91E63] opacity-90 flex items-center justify-center">
//                     <Zap size={28} className="text-white animate-pulse" />
//                   </div>
//                </div>
//                <p className="text-[11px] font-black uppercase text-slate-950 tracking-tighter">Growth Engine</p>
//                <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">// Precision Optimized</p>
//             </div>
//           </div>

//         </div>
//       </main>

//     </div>
//   );
// };

// export default AdMotionPremiumHero;


import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Zap, CalendarDays, BarChart3, Target } from "lucide-react";
import { useContactFormContext } from "../../context/ContactFormContext";

const statusMessages = [
  { title: "Scale Fast.", desc: "Precision Marketing" },
  { title: "Build Smart.", desc: "Conversion Funnels" },
  { title: "Dominate.", desc: "Market Takeover" },
];

const AdMotionFixedHero = () => {
  const [index, setIndex] = useState(0);
  const { openForm } = useContactFormContext();

  useEffect(() => {
    const timer = setInterval(() => setIndex((prev) => (prev + 1) % statusMessages.length), 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="py-24 min-h-screen bg-white font-sans text-slate-950 overflow-hidden relative selection:bg-[#E91E63]/20">
      
      {/* --- BACKGROUND LAYER --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2070" 
          className="w-full h-full object-cover grayscale opacity-[0.18]" 
          alt="bg"
        />
        {/* Logo Colors Blurs - Low Opacity with Animations */}
        <div className="absolute top-0 right-0 w-[60vw] h-[60vw] bg-[#E91E63] rounded-full blur-[150px] opacity-[0.08] -mr-40 -mt-40 animate-drift-slow"></div>
        <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] bg-[#0083B0] rounded-full blur-[150px] opacity-[0.06] -ml-40 -mb-40 animate-pulse-glow"></div>
        <div className="absolute top-1/3 right-1/4 w-[40vw] h-[40vw] bg-[#FFD700] rounded-full blur-[200px] opacity-[0.04] -mr-20 animate-float-wave"></div>
      </div>

      {/* --- VERTICAL SIDEBAR BRANDING (Desktop Only) --- */}
      <div className="fixed left-0 top-0 h-full w-20 md:w-28 border-r border-gray-100 hidden lg:flex items-center justify-center z-40 bg-white">
        <h2 className="rotate-[-90deg] text-7xl font-black tracking-tighter text-slate-900/[0.03] whitespace-nowrap uppercase select-none">
          AD<span className="text-orange-500/10">MOTION</span>
        </h2>
      </div>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="relative z-10 min-h-screen flex items-center ">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Editorial Typography */}
          <div className="lg:col-span-7 space-y-8 py-12">
            <div className="flex items-center gap-4">
              <div className="h-[2px] w-12 bg-orange-500"></div>
              <p className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-gray-400">
                Digital <span className="text-slate-900">Acceleration</span>
              </p>
            </div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1] tracking-tighter text-slate-950">
              Grow Business <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700]">
                 Online Faster
              </span><br />
              with AdMotion.
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-gray-500 text-lg md:text-xl font-medium max-w-xl leading-relaxed">
              Engineering high-converting digital strategies to turn visibility into measurable revenue for startups and established brands.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center gap-4 pt-4">
                <button 
                  onClick={openForm}
                  className="w-full sm:w-auto flex items-center justify-center gap-3 bg-slate-950 text-white px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-orange-600 transition-all shadow-xl hover:shadow-2xl hover:scale-105">
                   Get Started <Zap size={16} className="text-[#FFD700]" />
                </button>
                <button 
                  onClick={openForm}
                  className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white text-slate-900 border border-gray-100 px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-gray-50 transition-all hover:shadow-lg">
                  <CalendarDays size={16} /> Book Free Call
                </button>
            </motion.div>
          </div>

          {/* Right Side: Animated Mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-5 relative flex justify-center items-center w-full py-4 sm:py-8 md:py-0">
            {/* The Device Frame */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="relative w-full max-w-[400px] aspect-[9/14] bg-slate-950 rounded-2xl sm:rounded-3xl p-3 sm:p-4 md:p-5 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.4)] sm:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.5)] border-8 sm:border-[10px] border-slate-900 group overflow-hidden">
               
               {/* Internal Image */}
               <div className="absolute inset-0 z-0 m-0.5 sm:m-1 rounded-xl sm:rounded-2xl overflow-hidden opacity-60 group-hover:opacity-75 transition-opacity duration-500">
                  <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="team" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent"></div>
               </div>
               
               {/* Animated Text Content */}
               <div className="relative z-10 h-full flex flex-col justify-end pb-2 sm:pb-3 md:pb-4">
                  <div className="h-24 sm:h-28 md:h-32 flex items-center justify-center mb-2 sm:mb-3 md:mb-4">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="text-center px-2"
                      >
                         <p className="text-white text-lg sm:text-2xl md:text-3xl font-black tracking-tight">{statusMessages[index].title}</p>
                         <p className="text-gray-400 text-[8px] sm:text-[9px] md:text-[10px] font-bold uppercase tracking-widest mt-1">
                            {statusMessages[index].desc}
                         </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                  <button className="w-full py-2.5 sm:py-3 md:py-4 bg-white/10 backdrop-blur-md border border-white/10 rounded-lg sm:rounded-xl flex items-center justify-center gap-1.5 sm:gap-2 text-white font-black uppercase tracking-widest text-[8px] sm:text-[9px] md:text-[10px] hover:bg-orange-500 transition-colors">
                     View Case Study <ArrowRight size={12} />
                  </button>
               </div>
            </motion.div>
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.5 }}
  whileHover={{ y: -6 }}
  className="
    absolute 
    -top-3 -right-3 md:-top-7 md:-right-7
    w-36 sm:w-48 
    backdrop-blur-xl bg-white/80 
    border border-white/40 
    rounded-2xl sm:rounded-3xl 
    shadow-lg sm:shadow-2xl 
    p-3 sm:p-5 
    z-20
  "
>

  {/* Gradient Icon */}
  <motion.div
    animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
    transition={{ duration: 6, repeat: Infinity }}
    className="
      w-full h-12 sm:h-16 
      rounded-xl sm:rounded-2xl 
      mb-3 sm:mb-4 
      flex items-center justify-center text-white 
      bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700] 
      bg-[length:200%_200%]
    "
  >
    <Zap size={16} />
  </motion.div>

  {/* Text */}
  <p className="text-[10px] sm:text-xs font-black text-slate-900 uppercase">
    Growth Engine
  </p>

  <p className="text-[8px] sm:text-[10px] text-gray-500 font-semibold uppercase mt-1">
    Live Analytics
  </p>

  {/* Animated Bar */}
  <motion.div
    initial={{ width: "40%" }}
    animate={{ width: ["40%", "80%", "60%"] }}
    transition={{ duration: 3, repeat: Infinity }}
    className="h-1 bg-gradient-to-r from-[#0083B0] to-[#E91E63] rounded-full mt-3"
  />

</motion.div>
          </motion.div>
          {/* Floating Decorative Element */}
          <div className="absolute -bottom-8 sm:-bottom-6 left-1/2 -translate-x-1/2 bg-white px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 rounded-full shadow-xl sm:shadow-2xl border border-gray-100 flex items-center gap-2 sm:gap-3 md:gap-4">
            <div className="flex -space-x-2 sm:-space-x-3">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full border-2 border-white bg-gray-200 flex-shrink-0">
                   <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" className="rounded-full w-full h-full" />
                </div>
              ))}
            </div>
            <p className="text-slate-900 text-xs sm:text-sm font-bold">Joined by 500+ Businesses</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdMotionFixedHero;

// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { ArrowRight, Zap, CalendarDays } from "lucide-react";

// const statusMessages = [
//   { title: "Scale Fast.", desc: "Precision Marketing" },
//   { title: "Build Smart.", desc: "Conversion Funnels" },
//   { title: "Dominate.", desc: "Market Takeover" },
// ];

// const AdMotionHeroPremium = () => {
//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setIndex((prev) => (prev + 1) % statusMessages.length);
//     }, 4000);
//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <div className="min-h-screen bg-white relative overflow-hidden">

//       {/* PREMIUM BACKGROUND */}
//       <div className="absolute inset-0 z-0">
//         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#E91E63]/10 blur-[150px] rounded-full"></div>
//         <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#0083B0]/10 blur-[150px] rounded-full"></div>
//       </div>

//       <main className="relative z-10 max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">

//         {/* LEFT */}
//         <div className="space-y-8">
          
//           <div className="flex items-center gap-4">
//             <div className="h-[2px] w-12 bg-orange-500"></div>
//             <p className="text-xs font-black uppercase tracking-[0.4em] text-gray-400">
//               Digital <span className="text-slate-900">Acceleration</span>
//             </p>
//           </div>

//           {/* HEADING */}
//           <h1 className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tight text-slate-950">
//             Grow Business <br />

//             <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#004E64] via-[#9C1B4D] to-[#A88700]">
//               Online Faster
//             </span>

//             with AdMotion.
//           </h1>

//           {/* SUBTEXT */}
//           <p className="text-lg text-gray-500 max-w-xl leading-relaxed">
//             Engineering high-converting digital strategies that turn attention into predictable revenue.
//           </p>

//           {/* CTA */}
//           <div className="flex flex-col sm:flex-row gap-4 pt-4">

//             {/* PRIMARY */}
//             <button className="group relative px-8 py-4 bg-slate-900 text-white rounded-xl font-bold overflow-hidden shadow-xl">
              
//               <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition duration-700"></span>

//               <span className="relative flex items-center gap-2">
//                 Initiate Growth
//                 <Zap size={16} className="text-[#FFD700]" />
//               </span>
//             </button>

//             {/* SECONDARY */}
//             <button className="px-8 py-4 border border-gray-200 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-50 transition">
//               <CalendarDays size={16} />
//               Book Free Call
//             </button>

//           </div>

//         </div>

//         {/* RIGHT */}
//         <div className="relative flex justify-center">

//           {/* GLOW */}
//           <div className="absolute w-[300px] h-[300px] bg-orange-400/20 blur-[120px] rounded-full"></div>

//           {/* PHONE */}
//           <div className="relative w-[300px] h-[600px] bg-slate-900 rounded-[3rem] p-4 shadow-[0_40px_100px_rgba(0,0,0,0.3)]">

//             <div className="w-full h-full bg-black rounded-[2.5rem] overflow-hidden relative">

//               {/* IMAGE */}
//               <img
//                 src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800"
//                 className="absolute inset-0 w-full h-full object-cover opacity-30"
//                 alt=""
//               />

//               {/* CONTENT */}
//               <div className="relative h-full flex flex-col justify-end p-6">

//                 <AnimatePresence mode="wait">
//                   <motion.div
//                     key={index}
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: -20 }}
//                   >
//                     <p className="text-white text-3xl font-black">
//                       {statusMessages[index].title}
//                     </p>
//                     <p className="text-gray-400 text-xs uppercase mt-1">
//                       {statusMessages[index].desc}
//                     </p>
//                   </motion.div>
//                 </AnimatePresence>

//                 <button className="mt-6 py-3 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center gap-2 text-white text-sm font-bold hover:bg-orange-500 transition">
//                   View Case Study <ArrowRight size={14} />
//                 </button>

//               </div>
//             </div>
//           </div>

//           {/* FLOATING CARD */}
//           <div className="absolute -top-6 -right-6 bg-white p-5 rounded-2xl shadow-xl border hidden md:block">
//             <div className="w-full h-16 bg-gradient-to-br from-[#E91E63] to-[#FFD700] rounded-xl mb-3 flex items-center justify-center">
//               <Zap className="text-white" />
//             </div>
//             <p className="text-xs font-bold">Growth Engine</p>
//             <p className="text-[10px] text-gray-400">Live Analytics</p>
//           </div>

//         </div>

//       </main>
//     </div>
//   );
// };

// export default AdMotionHeroPremium;