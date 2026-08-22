// import React from 'react';
// import { Target, MessageCircle, BarChart3, Rocket, CheckCircle2, ArrowRight } from 'lucide-react';

// const LeadGrowth = () => {
//   const points = [
//     { title: "Lead Funnels", icon: <Target className="text-orange-500" /> },
//     { title: "WhatsApp & Email Marketing", icon: <MessageCircle className="text-blue-500" /> },
//     { title: "Conversion Optimization", icon: <BarChart3 className="text-pink-500" /> },
//     { title: "Sales Strategy", icon: <Rocket className="text-yellow-500" /> },
//   ];

//   return (
//     <section className="py-24 bg-white relative overflow-hidden">
//       {/* Royal Background Elements */}
//       <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-50/50 rounded-full blur-[120px] -mr-64 -mt-64"></div>
      
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="grid lg:grid-cols-2 gap-16 items-center">
          
//           {/* Left Side: Premium Visual Content */}
//           <div className="relative group">
//             {/* The "Growth" Card Overlay */}
//             <div className="absolute -top-6 -right-6 z-20 bg-white p-6 rounded-3xl shadow-2xl border border-gray-100 animate-bounce-slow">
//               <div className="flex items-center gap-4">
//                 <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold">
//                   +85%
//                 </div>
//                 <div>
//                   <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">ROI Increase</p>
//                   <p className="text-sm font-bold text-slate-900">Conversion Peak</p>
//                 </div>
//               </div>
//             </div>

//             <div className="relative rounded-[3rem] overflow-hidden border-[8px] border-gray-50 shadow-2xl">
//               <img 
//                 src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=2070" 
//                 alt="Growth Strategy" 
//                 className="w-full h-[600px] object-cover group-hover:scale-105 transition-transform duration-700"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
              
//               <div className="absolute bottom-10 left-10 right-10">
//                 <div className="p-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl">
//                   <p className="text-white text-lg font-medium italic">
//                     "Strategy is the art of making your audience fall in love with your brand."
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Right Side: High-End Content */}
//           <div className="space-y-10">
//             <div className="space-y-4">
//               <span className="px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-600 text-xs font-black uppercase tracking-[0.3em]">
//                 Growth Engine
//               </span>
//               <h2 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight">
//                 Lead Generation
//                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0083B0] to-[#E91E63]">
//                    & Growth
//                 </span>
//               </h2>
//               <p className="text-xl text-gray-500 leading-relaxed max-w-lg">
//                 Convert your audience into paying customers with smart strategies that work while you sleep.
//               </p>
//             </div>

//             {/* Premium Feature List */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//               {points.map((item, index) => (
//                 <div 
//                   key={index} 
//                   className="group p-6 bg-gray-50 rounded-2xl border border-transparent hover:border-orange-200 hover:bg-white hover:shadow-xl transition-all duration-300"
//                 >
//                   <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
//                     {item.icon}
//                   </div>
//                   <h4 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h4>
//                   <div className="flex items-center gap-2 text-orange-600 font-bold text-xs uppercase tracking-widest">
//                     <CheckCircle2 size={14} /> Result Driven
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Royal CTA */}
//             <div className="pt-6">
//               <button className="group relative px-10 py-5 bg-slate-900 text-white rounded-2xl font-bold text-lg overflow-hidden transition-all hover:pr-14 hover:bg-orange-600 shadow-2xl">
//                 <span className="relative z-10 flex items-center gap-3">
//                   Unlock Growth Strategy <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
//                 </span>
//               </button>
//             </div>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// };

// export default LeadGrowth;



import React from 'react';
import { Target, MessageCircle, BarChart3, Rocket, CheckCircle2, ArrowRight } from 'lucide-react';

const LeadGrowth = () => {
  const points = [
    { title: "Lead Funnels", icon: <Target className="text-orange-500" /> },
    { title: "WhatsApp & Email Marketing", icon: <MessageCircle className="text-blue-500" /> },
    { title: "Conversion Optimization", icon: <BarChart3 className="text-pink-500" /> },
    { title: "Sales Strategy", icon: <Rocket className="text-yellow-500" /> },
  ];

  return (
    <section className="py-28 bg-white relative overflow-hidden">
      
      {/* Premium Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-100/40 rounded-full blur-[140px] -mr-64 -mt-64"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-100/40 rounded-full blur-[120px] -ml-40 -mb-40"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          {/* LEFT IMAGE */}
          <div className="relative group">
            
            {/* Floating ROI Card */}
            <div className="absolute -top-8 -right-8 z-20 bg-white/80 backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-lg">
                  +85%
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">ROI Boost</p>
                  <p className="text-sm font-bold text-slate-900">Conversion Peak</p>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="relative rounded-[3rem] overflow-hidden border-[10px] border-gray-50 shadow-[0_20px_60px_rgba(0,0,0,0.1)]">
              <img 
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=2070" 
                alt="Growth Strategy" 
                className="w-full h-[620px] object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

              {/* Quote */}
              <div className="absolute bottom-10 left-10 right-10">
                <div className="p-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl">
                  <p className="text-white text-lg font-medium italic">
                    “Strategy turns attention into revenue.”
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="space-y-12">

            <div className="space-y-5">
              <span className="px-5 py-2 rounded-full bg-orange-500/10 text-orange-600 text-xs font-black uppercase tracking-[0.35em]">
                Growth Engine
              </span>

              <h2 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight">
                Lead Generation
                <span className=" text-transparent bg-clip-text bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700]">
                  & Growth
                </span>
              </h2>

              <p className="text-lg text-gray-500 leading-relaxed max-w-lg">
                We design systems that don’t just attract attention — they convert, nurture, and scale your business automatically.
              </p>
            </div>

            {/* FEATURES */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {points.map((item, index) => (
                <div 
                  key={index}
                  className="group p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                >
                  <div className="mb-4 group-hover:scale-110 transition">
                    {item.icon}
                  </div>

                  <h4 className="text-lg font-bold text-slate-900 mb-2">
                    {item.title}
                  </h4>

                  <div className="flex items-center gap-2 text-orange-600 font-bold text-xs uppercase tracking-widest">
                    <CheckCircle2 size={14} /> Result Driven
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-4">
              <button className="group relative px-10 py-5 rounded-2xl font-bold text-lg text-white overflow-hidden bg-slate-900 hover:bg-orange-600 transition-all shadow-[0_10px_40px_rgba(0,0,0,0.2)]">
                
                {/* Shine Effect */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition duration-700"></span>

                <span className="relative z-10 flex items-center gap-3">
                  Unlock Growth Strategy 
                  <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default LeadGrowth;