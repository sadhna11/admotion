// // // import React from 'react';
// // // import { motion } from 'framer-motion';
// // // import { 
// // //   Plane, Store, Bus, Maximize, Train, Tv, Truck, ArrowUpRight, 
// // //   Users, Globe, Zap, BarChart3, ChevronRight 
// // // } from 'lucide-react';

// // // const AdvertisingEcosystem = () => {
// // //   const categories = [
// // //     { id: 'airport', title: 'Airport Advertising', icon: Plane, color: 'from-[#0083B0] to-blue-400', tag: 'Premium' },
// // //     { id: 'mall', title: 'Mall Branding', icon: Store, color: 'from-[#E91E63] to-pink-400', tag: 'Engagement' },
// // //     { id: 'bus-shelter', title: 'Bus Shelters', icon: Bus, color: 'from-[#FFD700] to-yellow-500', tag: 'Urban' },
// // //     { id: 'billboard', title: 'Billboards', icon: Maximize, color: 'from-[#0083B0] to-cyan-500', tag: 'Dominance' },
// // //     { id: 'bus-brand', title: 'Bus Branding', icon: Bus, color: 'from-[#E91E63] to-rose-500', tag: 'Transit' },
// // //     { id: 'train', title: 'Train Branding', icon: Train, color: 'from-[#FFD700] to-orange-400', tag: 'Nationwide' },
// // //     { id: 'led', title: 'LED Displays', icon: Tv, color: 'from-[#0083B0] to-indigo-500', tag: 'Digital' },
// // //     { id: 'mobile-van', title: 'Mobile Vans', icon: Truck, color: 'from-[#E91E63] to-purple-500', tag: 'Targeted' },
// // //   ];

// // //   return (
// // //     <div className="bg-[#fcfcfd] text-slate-900 selection:bg-orange-500 selection:text-white">
      
// // //       {/* --- HERO: THE ECOSYSTEM --- */}
// // //       <section className="relative min-h-[90vh] flex flex-col justify-center px-6 lg:px-16 overflow-hidden">
// // //         <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50 -z-10 skew-x-[-12deg] translate-x-20"></div>
        
// // //         <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-20 items-center">
// // //           <div className="space-y-10">
// // //             <motion.div 
// // //               initial={{ opacity: 0, x: -20 }}
// // //               animate={{ opacity: 1, x: 0 }}
// // //               className="flex items-center gap-3 text-orange-600 font-black uppercase tracking-[0.3em] text-xs"
// // //             >
// // //               <Zap size={16} fill="currentColor" /> What We Offer
// // //             </motion.div>
            
// // //             <motion.h1 
// // //               initial={{ opacity: 0, y: 30 }}
// // //               animate={{ opacity: 1, y: 0 }}
// // //               className="text-7xl lg:text-9xl font-black leading-[0.85] tracking-tighter"
// // //             >
// // //               OUR <br /> ADVERTISING <br /> 
// // //               <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700]">
// // //                 ECOSYSTEM
// // //               </span>
// // //             </motion.h1>

// // //             <motion.p 
// // //               initial={{ opacity: 0 }}
// // //               animate={{ opacity: 1 }}
// // //               transition={{ delay: 0.3 }}
// // //               className="text-xl text-gray-500 font-medium max-w-lg leading-relaxed border-l-4 border-slate-900 pl-6"
// // //             >
// // //               From airports to highways, we provide high-impact Outdoor & Transit solutions designed to dominate the skyline.
// // //             </motion.p>
// // //           </div>

// // //           {/* Abstract Floating Shapes (Instead of Cards) */}
// // //           <div className="relative h-[500px] hidden lg:block">
// // //             <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
// // //             <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
// // //             <div className="grid grid-cols-2 gap-4 h-full pt-20">
// // //                <div className="bg-white p-8 rounded-3xl shadow-2xl self-start rotate-[-6deg] border border-gray-100">
// // //                   <p className="text-4xl font-black text-slate-900">4000+</p>
// // //                   <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">Brands Served</p>
// // //                </div>
// // //                <div className="bg-slate-900 p-8 rounded-3xl shadow-2xl self-end rotate-[3deg] text-white">
// // //                   <p className="text-4xl font-black text-orange-500">50+</p>
// // //                   <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">Cities Covered</p>
// // //                </div>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* --- THE SERVICES STRIP (NO CARDS) --- */}
// // //       <section className="py-20 border-y border-gray-100 bg-white">
// // //         <div className="max-w-screen-2xl mx-auto">
// // //           {categories.map((cat, idx) => (
// // //             <div 
// // //               key={cat.id}
// // //               className="group relative border-b border-gray-50 last:border-0 overflow-hidden"
// // //             >
// // //               {/* This is the magic: Clicking this launches a route or new page */}
// // //               <a 
// // //                 href={`/services/${cat.id}`} 
// // //                 className="flex flex-col lg:flex-row items-center justify-between py-12 px-6 lg:px-16 group-hover:bg-gray-50 transition-all duration-700 relative z-10"
// // //               >
// // //                 <div className="flex items-center gap-10">
// // //                   <span className="text-gray-200 font-black text-4xl group-hover:text-orange-100 transition-colors">
// // //                     0{idx + 1}
// // //                   </span>
// // //                   <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-white shadow-lg`}>
// // //                     <cat.icon size={32} />
// // //                   </div>
// // //                   <h3 className="text-4xl lg:text-6xl font-black uppercase tracking-tighter group-hover:translate-x-4 transition-transform duration-500">
// // //                     {cat.title}
// // //                   </h3>
// // //                 </div>

// // //                 <div className="flex items-center gap-6 mt-6 lg:mt-0">
// // //                   <span className="px-4 py-1 rounded-full border border-gray-200 text-[10px] font-black uppercase tracking-widest group-hover:border-orange-500 group-hover:text-orange-600">
// // //                     {cat.tag}
// // //                   </span>
// // //                   <div className="w-16 h-16 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all duration-500">
// // //                     <ArrowUpRight size={24} />
// // //                   </div>
// // //                 </div>
// // //               </a>

// // //               {/* Reveal Image on Hover (Mexora/Arpeggio Style) */}
// // //               <div className="absolute right-[20%] top-1/2 -translate-y-1/2 w-64 h-40 rounded-2xl overflow-hidden opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-500 pointer-events-none z-0 hidden lg:block">
// // //                 <img 
// // //                   src={`https://source.unsplash.com/featured/?${cat.title.replace(' ', ',')}`} 
// // //                   className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
// // //                   alt={cat.title}
// // //                 />
// // //               </div>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       </section>

// // //       {/* --- WHY US (The Experience Grid) --- */}
// // //       <section className="py-32 px-6 lg:px-16 bg-slate-950 text-white overflow-hidden">
// // //         <div className="max-w-7xl mx-auto">
// // //           <div className="grid lg:grid-cols-2 gap-20 items-center">
// // //             <div className="space-y-8">
// // //               <h2 className="text-6xl font-black uppercase leading-tight tracking-tighter">
// // //                 Why Choose <br /> <span className="text-orange-500">AdMotion?</span>
// // //               </h2>
// // //               <p className="text-gray-400 text-xl font-medium leading-relaxed">
// // //                 28+ years of turning urban landscapes into brand canvases. We don't just put up ads; we build continuous visibility.
// // //               </p>
              
// // //               <div className="grid grid-cols-2 gap-10 pt-10">
// // //                 {[
// // //                   { label: 'Brands Served', val: '4000+', icon: Users },
// // //                   { label: 'Cities Covered', val: '50+', icon: Globe },
// // //                   { label: 'Experts', val: '100+', icon: BarChart3 },
// // //                   { label: 'Experience', val: '28+ Yrs', icon: Zap }
// // //                 ].map(stat => (
// // //                   <div key={stat.label} className="space-y-2">
// // //                     <stat.icon className="text-orange-500 mb-4" size={32} />
// // //                     <p className="text-4xl font-black">{stat.val}</p>
// // //                     <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
// // //                   </div>
// // //                 ))}
// // //               </div>
// // //             </div>

// // //             {/* High-Impact Visual */}
// // //             <div className="relative group">
// // //               <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-[#E91E63] rounded-[3rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
// // //               <div className="relative bg-black rounded-[3rem] overflow-hidden border border-white/10 aspect-square">
// // //                 <img 
// // //                   src="https://images.unsplash.com/photo-1493397212122-2b85dda8106b?q=80&w=2071" 
// // //                   className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000"
// // //                   alt="City Skyline"
// // //                 />
// // //                 <div className="absolute inset-0 flex items-center justify-center">
// // //                    <div className="text-center">
// // //                       <p className="text-7xl font-black text-white italic">LEADER</p>
// // //                       <p className="text-xs font-black uppercase tracking-[0.5em] text-orange-500 mt-2">In Transit Media</p>
// // //                    </div>
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </section>

// // //     </div>
// // //   );
// // // };

// // // export default AdvertisingEcosystem;


 


// // import React from "react";
// // import {
// //   Plane, Store, Bus, Maximize, Train, Tv, Truck
// // } from "lucide-react";

// // const AdvertisingEcosystem = () => {

// //   const services = [
// //     { title: "Airport Ads", icon: Plane, color: "from-[#0083B0] to-blue-400", tilt: "-rotate-2" },
// //     { title: "Mall Branding", icon: Store, color: "from-[#E91E63] to-pink-400", tilt: "rotate-2" },
// //     { title: "Bus Shelters", icon: Bus, color: "from-[#FFD700] to-yellow-500", tilt: "-rotate-1" },
// //     { title: "Billboards", icon: Maximize, color: "from-[#0083B0] to-cyan-500", tilt: "rotate-1" },

// //     { title: "Bus Branding", icon: Bus, color: "from-[#E91E63] to-rose-500", tilt: "-rotate-2" },
// //     { title: "Train Ads", icon: Train, color: "from-[#FFD700] to-orange-400", tilt: "rotate-2" },
// //     { title: "LED Displays", icon: Tv, color: "from-[#0083B0] to-indigo-500", tilt: "-rotate-1" },
// //     { title: "Mobile Vans", icon: Truck, color: "from-[#E91E63] to-purple-500", tilt: "rotate-1" },
// //   ];

// //   return (
// //     <div className="bg-[#FAFAFA] text-slate-900 py-16 px-5 md:px-12">

// //       {/* 🔥 HEADING + PARAGRAPH */}
// //       <div className="max-w-3xl mx-auto text-center mb-12">
// //         <h2 className="text-3xl md:text-5xl font-black mb-4">
// //           Our Advertising Ecosystem
// //         </h2>

// //         <p className="text-gray-500 text-sm md:text-base leading-relaxed">
// //           We provide powerful offline advertising solutions across airports, malls, roads, and transit systems. 
// //           Our goal is simple — make your brand visible everywhere your audience goes, from busy streets to premium locations, 
// //           ensuring maximum reach, recall, and real-world impact.
// //         </p>
// //       </div>

// //       {/* 🔥 CARDS GRID */}
// //       <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">

// //         {services.map((item, i) => {
// //           const Icon = item.icon;

// //           return (
// //             <div
// //               key={i}
// //               className={`
// //                 group bg-white p-5 rounded-2xl shadow-sm hover:shadow-xl 
// //                 transition-all duration-300 cursor-pointer
// //                 ${item.tilt} hover:rotate-0
// //               `}
// //             >
// //               {/* Icon */}
// //               <div className={`
// //                 w-12 h-12 flex items-center justify-center rounded-xl mb-4
// //                 bg-gradient-to-br ${item.color} text-white
// //               `}>
// //                 <Icon size={22} />
// //               </div>

// //               {/* Title */}
// //               <h3 className="font-bold text-sm md:text-base">
// //                 {item.title}
// //               </h3>

// //               {/* Small line */}
// //               <div className={`h-1 w-10 mt-3 bg-gradient-to-r ${item.color} rounded-full`}></div>
// //             </div>
// //           );
// //         })}

// //       </div>
// //     </div>
// //   );
// // };

// // export default AdvertisingEcosystem;


// import React from "react";
// import {
//   Plane, Store, Bus, Maximize, Train, Tv, Truck
// } from "lucide-react";

// const AdvertisingEcosystem = () => {

//   const services = [
//     { title: "Airport Ads", icon: Plane, color: "bg-[#0083B0]" },
//     { title: "Mall Branding", icon: Store, color: "bg-[#E91E63]" },
//     { title: "Bus Shelters", icon: Bus, color: "bg-[#FFD700]" },
//     { title: "Billboards", icon: Maximize, color: "bg-[#0083B0]" },

//     { title: "Bus Branding", icon: Bus, color: "bg-[#E91E63]" },
//     { title: "Train Ads", icon: Train, color: "bg-[#FFD700]" },
//     { title: "LED Displays", icon: Tv, color: "bg-[#0083B0]" },
//     { title: "Mobile Vans", icon: Truck, color: "bg-[#E91E63]" },
//   ];

//   return (
//     <div className="bg-[#f8fafc] py-16 px-5 md:px-12">

//       {/* Heading */}
//       <div className="max-w-3xl mx-auto text-center mb-12">
//         <h2 className="text-3xl md:text-5xl font-black mb-4">
//           Our Advertising Ecosystem
//         </h2>

//         <p className="text-gray-500 text-sm md:text-base">
//           We provide powerful offline advertising solutions across airports,
//           malls, roads, and transit systems to maximize your brand visibility.
//         </p>
//       </div>

//       {/* Cards */}
//       <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">

//         {services.map((item, i) => {
//           const Icon = item.icon;

//           return (
//             <div key={i} className="relative group">

//               {/* 🔶 BACK CARD (tilted) */}
//               <div className={`
//                 absolute inset-0 rounded-2xl 
//                 ${item.color}
//                 rotate-3 scale-[1.03]
//                 opacity-90
//                 transition-all duration-300
//                 group-hover:rotate-1
//               `}></div>

//               {/* ⚪ FRONT CARD */}
//               <div className={`
//                 relative bg-white rounded-2xl p-5 
//                 shadow-md hover:shadow-xl
//                 transition-all duration-300
//                 -rotate-2 group-hover:rotate-0
//               `}>

//                 {/* Icon */}
//                 <div className={`
//                   w-12 h-12 flex items-center justify-center 
//                   rounded-xl mb-4 text-white
//                   ${item.color}
//                 `}>
//                   <Icon size={22} />
//                 </div>

//                 {/* Title */}
//                 <h3 className="font-bold text-sm md:text-base text-slate-900">
//                   {item.title}
//                 </h3>

//               </div>
//             </div>
//           );
//         })}

//       </div>
//     </div>
//   );
// };

// export default AdvertisingEcosystem;


import {
  Plane, Store, Bus, Maximize, Train, Tv, Truck, Send
} from "lucide-react";
import { useContactFormContext } from '../../context/ContactFormContext';

const AdvertisingEcosystem = () => {
  const { openForm } = useContactFormContext();

  const services = [
    { title: "Airport Ads", icon: Plane, bg: "bg-blue-100", iconColor: "text-[#0083B0]" },
    { title: "Mall Branding", icon: Store, bg: "bg-pink-100", iconColor: "text-[#E91E63]" },
    { title: "Bus Shelters", icon: Bus, bg: "bg-yellow-100", iconColor: "text-[#e6b800]" },
    { title: "Billboards", icon: Maximize, bg: "bg-cyan-100", iconColor: "text-[#0083B0]" },

    { title: "Bus Branding", icon: Bus, bg: "bg-rose-100", iconColor: "text-[#E91E63]" },
    { title: "Train Ads", icon: Train, bg: "bg-orange-100", iconColor: "text-[#e6b800]" },
    { title: "LED Displays", icon: Tv, bg: "bg-indigo-100", iconColor: "text-[#0083B0]" },
    { title: "Mobile Vans", icon: Truck, bg: "bg-purple-100", iconColor: "text-[#E91E63]" },
  ];

  return (
    <div className="bg-[#f8fafc] py-16 px-5 md:px-12">

      {/* Heading */}
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700] font-bold mb-4">
          OUR ADVERTISING ECOYSTEM
        </h2>

        <p className="text-gray-500 text-sm md:text-base">
          We provide powerful offline advertising solutions across airports,
          malls, roads, and transit systems to maximize your brand visibility.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">

        {services.map((item, i) => {
          const Icon = item.icon;

          return (
            <div key={i} className="relative group">

              {/* Back Card (light tone) */}
              <div className={`
                absolute inset-0 rounded-2xl 
                ${item.bg}
                rotate-3 scale-[1.03]
                transition-all duration-300
                group-hover:rotate-1
              `}></div>

              {/* Front Card */}
              <div className={`
                relative bg-white rounded-2xl p-5 
                shadow-sm hover:shadow-lg
                transition-all duration-300
                -rotate-2 group-hover:rotate-0
              `}>

                {/* Icon */}
                <div className={`
                  w-12 h-12 flex items-center justify-center 
                  rounded-xl mb-4
                  ${item.bg}
                `}>
                  <Icon size={22} className={item.iconColor} />
                </div>

                {/* Title */}
                <h3 className="font-bold text-sm md:text-base text-slate-900">
                  {item.title}
                </h3>

                <button
                  type="button"
                  onClick={() => openForm(item.title)}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-slate-950 px-3 py-2 text-[10px] font-black uppercase tracking-widest text-white transition hover:bg-[#E91E63]"
                >
                  <Send size={12} />
                  Enquire
                </button>

              </div>
            </div>
          );
        })}

      </div>
    </div>
  );
};

export default AdvertisingEcosystem;
