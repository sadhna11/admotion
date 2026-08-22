import {React,  useState} from 'react';
import { BarChart, Palette, BadgeIndianRupee, Rocket, PhoneCall, Send, ArrowRight } from 'lucide-react';
/* ── Ticker ── */
const statItems = [
  { num: "5+", label: "Years of Experience" },
  { num: "200+", label: "Projects" },
  { num: "150+", label: "Campaigns" },
  { num: "500+", label: "Scaling Businesses" },
  { num: "150+", label: "Happy Clients" },
  { num: "160", label: "5 Star Reviews" },
];

const FinalSections = () => {
    const logos = ["Logoipsum", "Logoipsum", "Logoipsum", "Logoipsum", "Logoipsum", "Logoipsum"];
  const repeated = [...statItems, ...statItems, ...statItems];

  const reasons = [
    {
      title: "Data-Driven Strategies",
      desc: "We don't guess; we use real-time data to drive every decision and campaign.",
      icon: <BarChart className="text-orange-500" size={28} />,
    },
    {
      title: "Creative & Modern Design",
      desc: "High-end aesthetics that match your brand's royalty and catch the eye.",
      icon: <Palette className="text-[#E91E63]" size={28} />,
    },
    {
      title: "Affordable Pricing",
      desc: "Premium digital marketing solutions tailored to fit your business budget.",
      icon: <BadgeIndianRupee className="text-[#FFD700]" size={28} />,
    },
    {
      title: "Result-Focused Approach",
      desc: "Your growth is our only KPI. We focus on leads, sales, and ROI.",
      icon: <Rocket className="text-[#0083B0]" size={28} />,
    }
  ];

  return (
    <div className="bg-white">
      {/* --- WHY CHOOSE US SECTION --- */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-orange-500 font-black uppercase tracking-widest text-xs">The AdMotion Advantage</span>
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 mt-4 mb-8 leading-tight">
              Why Businesses <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700]">Trust Us</span>
            </h2>
            <p className="text-xl text-gray-500 font-medium leading-relaxed mb-10">
              We combine technical expertise with creative vision to deliver marketing that doesn't just look good—it performs.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {reasons.map((item, index) => (
                <div key={index} className="group p-6 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-500 border border-transparent hover:border-gray-100">
                  <div className="mb-4 p-3 bg-white w-fit rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Luxury Visual Element */}
          <div className="relative">
             <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-pink-500/20 blur-[100px] rounded-full"></div>
             <div className="relative rounded-[3rem] overflow-hidden border-[12px] border-white shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2070" 
                  alt="Team Collaboration" 
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute bottom-10 left-10 p-8 bg-white/90 backdrop-blur-md rounded-3xl shadow-xl max-w-xs border border-white/20">
                   <p className="text-slate-900 font-black text-2xl mb-1">99%</p>
                   <p className="text-gray-500 text-sm font-bold uppercase tracking-tighter">Client Satisfaction Rate</p>
                </div>
             </div>
          </div>
        </div>
                {/* CTA SECTION */}
        <div className="max-w-6xl mx-auto mt-24 px-4">
          <div className="bg-gradient-to-r from-[#0f172a] to-[#020617] text-white rounded-[2rem] p-10 md:p-16 text-center relative overflow-hidden shadow-2xl">
            
            {/* Grid effect */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle,_#ffffff_1px,_transparent_1px)] [background-size:20px_20px]"></div>

            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Let’s Build Your Digital Empire.
              </h3>

              <p className="text-gray-300 mb-8 max-w-xl mx-auto">
                The gap between you and your competitors is a Winning Strategy.
                Are you ready to bridge it?
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-4">
                
                <button className="px-8 py-4 bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700] rounded-xl font-semibold hover:bg-orange-600 transition">
                  Launch My Strategy
                </button>

                <button className="px-8 py-4 bg-white/10 border border-white/20 rounded-xl font-semibold hover:bg-white/20 transition">
                  Unlock AdMotion’s Formula
                </button>

              </div>

              {/* Stats */}
              <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-gray-400">
                <span>5+ Years Experience</span>
                <span>200+ Projects</span>
                <span>150+ Happy Clients</span>
                <span>160+ Reviews</span>
              </div>
            </div>
          </div>
        </div>
        {/* ═══════ TICKER ═══════ */}
        <div style={{ overflow: "hidden", background: "#f3f4f6", padding: "16px 0", borderTop: "1px solid #e5e7eb", marginTop: 0 }}>
          <div style={{ display: "flex", gap: 56, whiteSpace: "nowrap", animation: "ticker 22s linear infinite", width: "max-content" }}>
            {repeated.map((s, i) => (
              <span key={i} style={{ fontSize: 14, color: "#6b7280" }}>
                <span style={{ fontWeight: 900, color: "#111827" }}>{s.num}</span>{" "}{s.label}
              </span>
            ))}
          </div>
        </div>
      </section>




        </div>

  );
};

export default FinalSections;





// import { useEffect, useState } from "react";

// /* ── SVG background icons ── */
// const bgIconPaths = [
//   "M4 6h32v22H4zM4 12h32M13 28v6M27 28v6M10 34h20",
//   "M8 34V10l12-6 12 6v24H8zM14 22h12M14 27h12",
//   "M20 4a16 16 0 1 0 0 32A16 16 0 0 0 20 4zM20 4v32M4 20h32M7 10q13 5 26 0M7 30q13-5 26 0",
//   "M5 8h30v8H5zM9 16v14h22V16M13 21h14M13 26h10",
//   "M20 6a14 14 0 1 0 0 28A14 14 0 0 0 20 6zM13 13l14 14M27 13L13 27",
//   "M14 4l-8 12h6l-4 16 18-18h-8L26 4z",
//   "M10 28V18l10-8 10 8v10M15 28v-6h10v6",
//   "M6 10h28M6 18h28M6 26h28M18 6v24",
//   "M20 34V6M6 22l14-14 14 14M11 34h18",
//   "M4 30l8-12 6 6 8-10 10 16H4z",
// ];

// /* ── Donut progress ── */
// function DonutProgress({ value = 99 }) {
//   const r = 32;
//   const circ = 2 * Math.PI * r;
//   const [v, setV] = useState(0);
//   useEffect(() => {
//     const t = setTimeout(() => {
//       let x = 0;
//       const id = setInterval(() => {
//         x += 2;
//         if (x >= value) { x = value; clearInterval(id); }
//         setV(x);
//       }, 16);
//       return () => clearInterval(id);
//     }, 500);
//     return () => clearTimeout(t);
//   }, [value]);
//   const offset = circ - (v / 100) * circ;
//   return (
//     <div style={{ position: "relative", width: 80, height: 80, display: "flex", alignItems: "center", justifyContent: "center" }}>
//       <svg style={{ position: "absolute", width: "100%", height: "100%", transform: "rotate(-90deg)" }} viewBox="0 0 80 80">
//         <circle cx="40" cy="40" r={r} fill="white" stroke="#e5e7eb" strokeWidth="8" />
//         <circle cx="40" cy="40" r={r} fill="none" stroke="url(#dg)" strokeWidth="8"
//           strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset}
//           style={{ transition: "stroke-dashoffset 0.03s linear" }} />
//         <defs>
//           <linearGradient id="dg" x1="0%" y1="0%" x2="100%" y2="0%">
//             <stop offset="0%" stopColor="#f97316" />
//             <stop offset="100%" stopColor="#fb923c" />
//           </linearGradient>
//         </defs>
//       </svg>
//       <span style={{ position: "relative", fontSize: 15, fontWeight: 800, color: "#1f2937" }}>{v}%</span>
//     </div>
//   );
// }

// /* ── icons ── */
// const DataIcon = () => (
//   <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" style={{ width: 26, height: 26 }}>
//     <rect x="3" y="13" width="4" height="7" rx="1" />
//     <rect x="10" y="8" width="4" height="12" rx="1" />
//     <rect x="17" y="4" width="4" height="16" rx="1" />
//     <polyline points="3,9 10,5 17,2" strokeWidth="1.5" />
//   </svg>
// );
// const RocketIcon = () => (
//   <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" style={{ width: 26, height: 26 }}>
//     <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
//     <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
//   </svg>
// );
// const MarketIcon = () => (
//   <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" style={{ width: 26, height: 26 }}>
//     <circle cx="12" cy="12" r="9" />
//     <path d="M9.5 9.5 15 9M15 9v5.5M15 9 9 15" />
//     <path d="M9 15h6" />
//   </svg>
// );

// /* ── Feature card ── */
// function FeatureCard({ iconBg, icon, title, desc, glowColor }) {
//   return (
//     <div style={{
//       position: "relative", background: "white", borderRadius: 20,
//       border: "1.5px solid #e5e7eb", padding: "28px 22px 28px",
//       flex: 1, minWidth: 0, boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
//       overflow: "hidden",
//     }}>
//       {/* soft glow */}
//       <div style={{
//         position: "absolute", top: 0, left: 0, right: 0, bottom: 0, borderRadius: 20, pointerEvents: "none",
//         background: `radial-gradient(circle at 20% 20%, ${glowColor}, transparent 60%)`,
//       }} />
//       {/* icon badge */}
//       <div style={{
//         position: "relative", width: 58, height: 58, borderRadius: 16,
//         background: iconBg, display: "flex", alignItems: "center", justifyContent: "center",
//         marginBottom: 18, boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
//       }}>
//         {icon}
//       </div>
//       <h3 style={{ position: "relative", fontWeight: 800, fontSize: 17, color: "#111827", margin: "0 0 8px", textAlign: "center" }}>{title}</h3>
//       <p style={{ position: "relative", color: "#6b7280", fontSize: 13.5, lineHeight: 1.65, margin: 0, textAlign: "center" }}>{desc}</p>
//     </div>
//   );
// }

// /* ── Phone mockup ── */
// function PhoneMockup() {
//   return (
//     <div style={{ position: "relative", width: 110, height: 220, flexShrink: 0 }}>
//       <div style={{
//         width: "100%", height: "100%", background: "#111827", borderRadius: 30,
//         border: "5px solid #1f2937", boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
//         overflow: "hidden", display: "flex", flexDirection: "column",
//       }}>
//         {/* dynamic island */}
//         <div style={{ background: "#111827", padding: "7px 0 5px", display: "flex", justifyContent: "center", flexShrink: 0 }}>
//           <div style={{ width: 52, height: 11, background: "#000", borderRadius: 8 }} />
//         </div>
//         {/* screen collage */}
//         <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1.5, background: "#374151" }}>
//           <div style={{ background: "linear-gradient(135deg,#cbd5e1,#94a3b8)" }} />
//           <div style={{ background: "linear-gradient(135deg,#fef3c7,#d97706,#92400e)", opacity: 0.7 }} />
//           <div style={{ background: "linear-gradient(135deg,#bfdbfe,#3b82f6)" }} />
//           <div style={{ background: "linear-gradient(135deg,#fce7f3,#f472b6)" }} />
//         </div>
//       </div>
//       {/* Donut badge */}
//       <div style={{ position: "absolute", bottom: -14, left: "50%", transform: "translateX(-50%)" }}>
//         <DonutProgress value={99} />
//       </div>
//     </div>
//   );
// }

// /* ── Right image panel ── */
// function RightPanel() {
//   const photos = [
//     { w: 68, bg: "linear-gradient(180deg,#e2e8f0,#94a3b8)", type: "bottle" },
//     { w: 80, bg: "linear-gradient(180deg,#fef9ec,#d4b896)", type: "hand" },
//     null, // phone
//     { w: 88, bg: "linear-gradient(180deg,#dbeafe,#93c5fd)", type: "woman" },
//     { w: 68, bg: "linear-gradient(180deg,#fce7f3,#f9a8d4)", type: "lips" },
//   ];
//   return (
//     <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
//       <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 220 }}>
//         {photos.map((col, i) =>
//           col === null ? (
//             <div key={i} style={{ display: "flex", alignItems: "flex-end", paddingBottom: 18 }}>
//               <PhoneMockup />
//             </div>
//           ) : (
//             <div key={i} style={{
//               width: col.w, height: "100%", borderRadius: 18,
//               background: col.bg, overflow: "hidden", flexShrink: 0,
//               display: "flex", alignItems: "flex-end", justifyContent: "center",
//             }}>
//               {col.type === "bottle" && (
//                 <div style={{ width: 18, height: 80, background: "rgba(100,116,139,0.5)", borderRadius: "8px 8px 0 0", marginBottom: 0 }} />
//               )}
//               {col.type === "hand" && (
//                 <div style={{ width: 40, height: 50, background: "rgba(180,140,100,0.5)", borderRadius: "20px 20px 0 0" }} />
//               )}
//               {col.type === "woman" && (
//                 <div style={{ width: 50, height: 120, background: "rgba(147,197,253,0.5)", borderRadius: "20px 20px 0 0" }} />
//               )}
//               {col.type === "lips" && (
//                 <div style={{ width: 42, height: 18, background: "rgba(244,114,182,0.7)", borderRadius: "8px 8px 0 0", marginBottom: 60 }} />
//               )}
//             </div>
//           )
//         )}
//       </div>
//       <p style={{ marginTop: 44, fontWeight: 800, fontSize: 15, color: "#111827", textAlign: "center" }}>
//         99% Verifiable Client Success
//       </p>
//     </div>
//   );
// }

// /* ── Ticker ── */
// const statItems = [
//   { num: "5+", label: "Years of Experience" },
//   { num: "200+", label: "Projects" },
//   { num: "150+", label: "Campaigns" },
//   { num: "500+", label: "Scaling Businesses" },
//   { num: "150+", label: "Happy Clients" },
//   { num: "160", label: "5 Star Reviews" },
// ];

// /* ── Main ── */
// export default function App() {
//   const logos = ["Logoipsum", "Logoipsum", "Logoipsum", "Logoipsum", "Logoipsum", "Logoipsum"];
//   const repeated = [...statItems, ...statItems, ...statItems];

//   return (
//     <div style={{ fontFamily: "'Inter',system-ui,sans-serif", background: "#f3f4f6", minHeight: "100vh" }}>

//       {/* ═══════ WHY CHOOSE US ═══════ */}
//       <section style={{ position: "relative", overflow: "hidden", padding: "16px 40px 80px", background: "#f3f4f6" }}>

//         {/* Blobs */}
//         <div style={{ position: "absolute", left: -90, top: 110, width: 280, height: 280, borderRadius: "50%", background: "radial-gradient(circle,#fb923c,#f87171)", opacity: 0.38, filter: "blur(60px)", pointerEvents: "none" }} />
//         <div style={{ position: "absolute", left: 60, bottom: -30, width: 150, height: 150, borderRadius: "50%", background: "radial-gradient(circle,#fb923c,#f472b6)", opacity: 0.28, filter: "blur(40px)", pointerEvents: "none" }} />
//         <div style={{ position: "absolute", left: "46%", bottom: 20, width: 130, height: 130, borderRadius: "50%", background: "radial-gradient(circle,#34d399,#2dd4bf)", opacity: 0.42, filter: "blur(36px)", pointerEvents: "none" }} />
//         <div style={{ position: "absolute", right: 10, top: 0, width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle,#34d399,#22d3ee)", opacity: 0.50, filter: "blur(60px)", pointerEvents: "none" }} />

//         {/* Top icon row */}
//         <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8, position: "relative", zIndex: 0 }}>
//           {bgIconPaths.map((d, i) => (
//             <svg key={i} viewBox="0 0 40 40" fill="none" stroke="#b0b8c8" strokeWidth="1.4" style={{ width: 36, height: 36, opacity: 0.7 }}>
//               <path d={d} />
//             </svg>
//           ))}
//         </div>

//         {/* Title */}
//         <h2 style={{ textAlign: "center", fontSize: 40, fontWeight: 900, color: "#111827", margin: "12px 0 44px", letterSpacing: -0.5, position: "relative" }}>
//           Why Choose Us
//         </h2>

//         {/* Body row */}
//         <div style={{ display: "flex", gap: 32, alignItems: "flex-start", maxWidth: 1160, margin: "0 auto", position: "relative" }}>
//           {/* Cards */}
//           <div style={{ display: "flex", gap: 18, flex: 1 }}>
//             <FeatureCard
//               iconBg="linear-gradient(135deg,#fb923c,#ef4444)"
//               icon={<DataIcon />}
//               title="Data"
//               desc="Our benties cearts, the data are slightly pre-highlighted."
//               glowColor="rgba(251,146,60,0.22)"
//             />
//             <FeatureCard
//               iconBg="linear-gradient(135deg,#34d399,#14b8a6)"
//               icon={<RocketIcon />}
//               title="Emerald Green"
//               desc="Very subtely markcs are soft gradiet-as our soar technologys."
//               glowColor="rgba(52,211,153,0.22)"
//             />
//             <FeatureCard
//               iconBg="linear-gradient(135deg,#60a5fa,#22d3ee)"
//               icon={<MarketIcon />}
//               title="Blue Marketing"
//               desc="Our caniet sulebirs and barketing as soniarys and and preatum."
//               glowColor="rgba(96,165,250,0.22)"
//             />
//           </div>
//           {/* Right panel */}
//           <RightPanel />
//         </div>
//       </section>


//       {/* CTA SECTION */}
//       <div className="max-w-6xl mx-auto mt-24 px-4">
//         <div className="bg-gradient-to-r from-[#0f172a] to-[#020617] text-white rounded-[2rem] p-10 md:p-16 text-center relative overflow-hidden shadow-2xl">
          
//           {/* Grid effect */}
//           <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle,_#ffffff_1px,_transparent_1px)] [background-size:20px_20px]"></div>

//           <div className="relative z-10">
//             <h3 className="text-3xl md:text-4xl font-bold mb-4">
//               Let’s Build Your Digital Empire.
//             </h3>

//             <p className="text-gray-300 mb-8 max-w-xl mx-auto">
//               The gap between you and your competitors is a Winning Strategy.
//               Are you ready to bridge it?
//             </p>

//             <div className="flex flex-col sm:flex-row justify-center gap-4">
              
//               <button className="px-8 py-4 bg-orange-500 rounded-xl font-semibold hover:bg-orange-600 transition">
//                 Launch My Strategy
//               </button>

//               <button className="px-8 py-4 bg-white/10 border border-white/20 rounded-xl font-semibold hover:bg-white/20 transition">
//                 Unlock AdMotion’s Formula
//               </button>

//             </div>

//             {/* Stats */}
//             <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-gray-400">
//               <span>5+ Years Experience</span>
//               <span>200+ Projects</span>
//               <span>150+ Happy Clients</span>
//               <span>160+ Reviews</span>
//             </div>
//           </div>
//         </div>
//       </div>
//       {/* ═══════ TICKER ═══════ */}
//       <div style={{ overflow: "hidden", background: "#f3f4f6", padding: "16px 0", borderTop: "1px solid #e5e7eb", marginTop: 0 }}>
//         <div style={{ display: "flex", gap: 56, whiteSpace: "nowrap", animation: "ticker 22s linear infinite", width: "max-content" }}>
//           {repeated.map((s, i) => (
//             <span key={i} style={{ fontSize: 14, color: "#6b7280" }}>
//               <span style={{ fontWeight: 900, color: "#111827" }}>{s.num}</span>{" "}{s.label}
//             </span>
//           ))}
//         </div>
//       </div>

//       <style>{`
//         @keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-33.333%); } }
//         * { box-sizing: border-box; }
//       `}</style>
//     </div>
//   );
// }
