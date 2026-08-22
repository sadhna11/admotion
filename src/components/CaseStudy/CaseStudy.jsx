// import React from 'react';
// import { Lightbulb, Rocket, BarChart4, TrendingUp, CheckCircle2, ArrowRight } from 'lucide-react';

// const ProcessAndCaseStudy = () => {
//   const steps = [
//     {
//       step: "01",
//       title: "Strategy",
//       desc: "We dive deep into your business DNA to create a custom roadmap for success.",
//       icon: <Lightbulb className="text-orange-500" size={28} />,
//       color: "from-orange-500/20 to-transparent"
//     },
//     {
//       step: "02",
//       title: "Execution",
//       desc: "Our experts launch high-performance campaigns with surgical precision.",
//       icon: <Rocket className="text-[#E91E63]" size={28} />,
//       color: "from-[#E91E63]/20 to-transparent"
//     },
//     {
//       step: "03",
//       title: "Growth",
//       desc: "We analyze, optimize, and scale your brand to new heights of revenue.",
//       icon: <BarChart4 className="text-[#0083B0]" size={28} />,
//       color: "from-[#0083B0]/20 to-transparent"
//     }
//   ];

//   return (
//     <div className="bg-[#FCFCFD] py-24 space-y-32">
      
//       {/* --- HOW IT WORKS SECTION --- */}
//       <section className="max-w-7xl mx-auto px-4">
//         <div className="text-center mb-20">
//           <h4 className="text-orange-500 font-black uppercase tracking-[0.3em] text-xs mb-4">Our Blueprint</h4>
//           <h2 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight">
//             How It <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-500">Works</span>
//           </h2>
//         </div>

//         <div className="grid md:grid-cols-3 gap-12 relative">
//           {/* Connecting Line (Desktop) */}
//           <div className="hidden md:block absolute top-1/4 left-0 w-full h-[2px] bg-gray-100 -z-10"></div>

//           {steps.map((item, index) => (
//             <div key={index} className="group relative bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500">
//               <div className={`absolute top-0 left-0 w-full h-2 rounded-t-[2.5rem] bg-gradient-to-b ${item.color}`}></div>
              
//               <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-white group-hover:shadow-lg transition-all duration-500">
//                 {item.icon}
//               </div>

//               <div className="space-y-4">
//                 <span className="text-5xl font-black text-gray-50 group-hover:text-orange-100 transition-colors">{item.step}</span>
//                 <h3 className="text-2xl font-bold text-slate-900">{item.title}</h3>
//                 <p className="text-gray-500 leading-relaxed font-medium">{item.desc}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* --- CASE STUDY SECTION --- */}
//       <section className="max-w-7xl mx-auto px-4">
//         <div className="bg-slate-900 rounded-[3.5rem] overflow-hidden relative">
//           {/* Royal Glow */}
//           <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 blur-[100px] rounded-full -mr-20 -mt-20"></div>

//           <div className="grid lg:grid-cols-2">
//             {/* Visual Side */}
//             <div className="p-12 md:p-20 flex flex-col justify-center bg-gradient-to-br from-slate-800 to-slate-900">
//               <span className="inline-block px-4 py-1 rounded-full bg-orange-500 text-white text-[10px] font-black uppercase tracking-widest mb-6">Success Story</span>
//               <h3 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">
//                 Local Food <br />Business <span className="text-orange-500">Growth</span>
//               </h3>
              
//               <div className="space-y-6">
//                 <div className="flex items-center gap-4 group">
//                   <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 border border-orange-500/20 group-hover:bg-orange-500 group-hover:text-white transition-all">
//                     <TrendingUp size={24} />
//                   </div>
//                   <div>
//                     <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Result</p>
//                     <p className="text-white font-bold text-xl">300% Increase in Orders</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Comparison Side */}
//             <div className="bg-white p-12 md:p-20">
//               <div className="space-y-12">
//                 {/* Before */}
//                 <div>
//                   <h4 className="text-slate-900 font-black text-xl mb-6 flex items-center gap-2">
//                     <span className="w-8 h-px bg-red-400"></span> Before AdMotion
//                   </h4>
//                   <ul className="space-y-4">
//                     <li className="flex items-center gap-3 text-gray-400 line-through decoration-red-400/50">
//                       <CheckCircle2 size={18} /> Low Digital Visibility
//                     </li>
//                     <li className="flex items-center gap-3 text-gray-400 line-through decoration-red-400/50">
//                       <CheckCircle2 size={18} /> Few Daily Organic Orders
//                     </li>
//                   </ul>
//                 </div>

//                 {/* After */}
//                 <div className="p-8 bg-orange-50 rounded-3xl border border-orange-100 relative">
//                   <div className="absolute -top-4 right-8 bg-orange-500 text-white px-4 py-1 rounded-full text-xs font-black shadow-lg">WINNER</div>
//                   <h4 className="text-slate-900 font-black text-xl mb-6 flex items-center gap-2">
//                     <span className="w-8 h-px bg-orange-500"></span> After AdMotion
//                   </h4>
//                   <ul className="space-y-4">
//                     <li className="flex items-center gap-3 text-slate-900 font-bold">
//                       <CheckCircle2 size={18} className="text-orange-500" /> Strong Instagram Presence
//                     </li>
//                     <li className="flex items-center gap-3 text-slate-900 font-bold">
//                       <CheckCircle2 size={18} className="text-orange-500" /> Targeted Local Ad Campaigns
//                     </li>
//                     <li className="flex items-center gap-3 text-slate-900 font-bold text-lg">
//                       <CheckCircle2 size={18} className="text-orange-500" /> Increased Revenue 🚀
//                     </li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Final CTA link */}
//         <div className="mt-12 text-center">
//           <button className="inline-flex items-center gap-3 text-slate-900 font-black text-lg group">
//             View All Case Studies 
//             <div className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-all">
//               <ArrowRight size={20} />
//             </div>
//           </button>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default ProcessAndCaseStudy;


import React from 'react';
import { Lightbulb, Rocket, BarChart4, TrendingUp, CheckCircle2, ArrowRight, Zap, Target, MousePointer2 } from 'lucide-react';

const ProcessAndCaseStudy = () => {
  const steps = [
    {
      step: "01",
      title: "Strategy",
      desc: "We dive deep into your business DNA to create a custom roadmap for success.",
      icon: <Target className="text-blue-500" size={24} />,
      accent: "bg-blue-500 hover:bg-blue-600 shadow-xl shadow-blue-300"
    },
    {
      step: "02",
      title: "Execution",
      desc: "Our experts launch high-performance campaigns with surgical precision.",
      icon: <Zap className="text-pink-600" size={24} />,
      accent: "bg-pink-600 hover:bg-pink-700 shadow-xl shadow-pink-300"
    },
    {
      step: "03",
      title: "Growth",
      desc: "We analyze, optimize, and scale your brand to new revenue heights.",
      icon: <TrendingUp className="text-yellow-600" size={24} />,
      accent: "bg-yellow-600 hover:bg-yellow-700 shadow-xl shadow-yellow-300"
    }
  ];

  return (
    <div className="bg-[#f8f9fb] pb-18 ">
      
      {/* --- UNIQUE PROCESS SECTION --- */}
      <section className="max-w-7xl mx-auto px-4 py-12 md:py-16 relative">
        {/* Aesthetic Background Text */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-[10rem] font-black text-gray-200/40 select-none z-0 hidden lg:block">
          ADMOTION
        </div> 

        <div className="relative z-10 flex flex-col lg:flex-row gap-16 items-start lg:items-end mb-20">
          <div className="lg:w-1/2 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-12 h-[2px] bg-orange-500"></span>
              <span className="text-orange-600 font-bold uppercase tracking-widest text-sm">The Blueprint</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-slate-900 leading-none">
              How <span className="text-blue-500"> We</span> <br />
              <span className="text-pink-600">Scale</span> <span className="text-yellow-600"> You.</span>
            </h2>
          </div>
          <p className="lg:w-1/2 text-xl text-gray-500 font-medium leading-relaxed">
            We don't just "run ads." We build a proprietary growth ecosystem tailored to your unique market position.
          </p>
        </div>

        {/* Staggered Process Cards */}
        <div className="grid md:grid-cols-3 gap-8 relative z-10">
          {steps.map((item, index) => (
            <div 
              key={index} 
              // className={`group relative p-8 md:p-10 bg-gray-50 rounded-[2rem] shadow-xl shadow-gray-400/50 border border-gray-100 transition-all duration-500 hover:-translate-y-4 ${
              //   index === 1 ? 'md:mt-12' : index === 2 ? 'md:mt-24' : ''
              // }`}
              className={`group relative p-8 md:p-10 bg-gray-50 rounded-[2rem] shadow-xl shadow-gray-400/50 border border-gray-100 transition-all duration-500 lg:hover:-translate-y-4 ${
                index === 1 ? 'lg:mt-12' : index === 2 ? 'lg:mt-24' : ''
              }`}
            >
              <div className="flex justify-between items-start mb-12">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-gray-50 group-hover:bg-slate-200 group-hover:text-white transition-colors duration-500`}>
                  {item.icon}
                </div>
                <span className="text-6xl font-black text-gray-100 group-hover:text-orange-500/10 transition-colors">
                  {item.step}
                </span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-4">{item.title}</h3>
              <p className="text-gray-500 leading-relaxed">{item.desc}</p>
              
              {/* Bottom Decorative Bar */}
              <div className={`absolute bottom-0 left-10 right-10 h-1 rounded-t-full transition-all duration-500 opacity-0 group-hover:opacity-100 ${item.accent}`}></div>
            </div>
          ))}
        </div>
      </section>

      {/* --- MODERN CASE STUDY SECTION --- */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-slate-900 rounded-[2rem] md:rounded-[3rem] p-6 md:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
          {/* Decorative Mesh Gradient */}
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-orange-500/20 via-transparent to-transparent"></div>
          
          <div className="relative z-10 grid lg:grid-cols-12 gap-12 lg:gap-20">
            
            {/* Case Study Metrics Side */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-orange-500 font-bold uppercase tracking-widest text-xs">Featured Results</span>
                <h3 className="text-4xl md:text-5xl font-black text-white mt-4 leading-tight">
                  The Burger <br />House Case.
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-3xl">
                  <p className="text-orange-500 text-3xl font-black">300%</p>
                  <p className="text-gray-400 text-sm font-bold uppercase mt-1">Order Growth</p>
                </div>
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-3xl">
                  <p className="text-white text-3xl font-black">12x</p>
                  <p className="text-gray-400 text-sm font-bold uppercase mt-1">Return on Ad Spend</p>
                </div>
              </div>

              <p className="text-gray-400 text-lg leading-relaxed">
                By implementing a localized "Hyper-Visual" funnel on Instagram, we turned a struggling local joint into the city's top-rated food destination.
              </p>
            </div>

            {/* Case Study Comparison Side (The "Versus" Card) */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row">
                
                {/* Before */}
                <div className="flex-1 p-8 md:p-10 border-b md:border-b-0 md:border-r border-gray-100">
                  <div className="flex items-center gap-2 mb-8">
                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                    <span className="font-bold text-slate-400 uppercase text-xs tracking-widest">Before AdMotion</span>
                  </div>
                  <ul className="space-y-6">
                    {['Invisible on Social Media', 'Manual Order Hassles', 'Stagnant Monthly Sales'].map((text, i) => (
                      <li key={i} className="flex gap-3 text-gray-400 line-through decoration-red-200 font-medium">
                        <CheckCircle2 size={18} className="shrink-0 text-gray-300" />
                        {text}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* After */}
                <div className="flex-1 p-8 md:p-10 bg-orange-50/50">
                  <div className="flex items-center gap-2 mb-8">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="font-bold text-slate-900 uppercase text-xs tracking-widest">After AdMotion</span>
                  </div>
                  <ul className="space-y-6">
                    {['Viral Content Strategy', 'Automated Funnel System', '3x Revenue Explosion'].map((text, i) => (
                      <li key={i} className="flex gap-3 text-slate-900 font-bold">
                        <CheckCircle2 size={18} className="shrink-0 text-orange-500" />
                        {text}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="mt-10 pt-8 border-t border-orange-100">
                    <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-orange-500 transition-all group">
                      READ FULL STORY
                      <MousePointer2 size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>
      
    </div>
  );
};

export default ProcessAndCaseStudy;