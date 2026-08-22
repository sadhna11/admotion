


// import React from 'react';
// import { 
//   Tv, Radio, Monitor, Layout, Maximize, 
//   Truck, Store, Layers, ArrowUpRight, Megaphone 
// } from 'lucide-react';

// const ServicesSection = () => {
//   const services = [
//     {
//       title: "Outdoor Advertising (OOH)",
//       icon: <Layers className="text-[#E91E63]" size={28} />,
//       desc: "Billboards, hoardings & high-impact outdoor media. Your all-in-one solution for planning and executing OOH campaigns.",
//       points: ["Billboards", "Hoardings", "Unipoles"],
//       className: "md:col-span-2 bg-[#1A1A1D] border-pink-900/30",
//       accent: "bg-[#E91E63]"
//     },
//     {
//       title: "Cinema Advertising",
//       icon: <Monitor className="text-[#0083B0]" size={28} />,
//       desc: "Big-screen impact before the show. Reach captive audiences at cinemas and multiplexes.",
//       points: ["Multiplexes", "On-Screen Ads"],
//       className: "md:col-span-1 bg-[#1A1A1D] border-blue-900/30",
//       accent: "bg-[#0083B0]"
//     },
//     {
//       title: "Radio Advertising",
//       icon: <Radio className="text-[#FFD700]" size={28} />,
//       desc: "Sound that reaches your audience wherever they are. High-frequency audio spots.",
//       points: ["FM Channels", "Audio Jingles"],
//       className: "md:col-span-1 bg-[#1A1A1D] border-yellow-900/30",
//       accent: "bg-[#FFD700]"
//     },
//     {
//       title: "Mobile Van & LED Van",
//       icon: <Truck className="text-[#E91E63]" size={28} />,
//       desc: "Dynamic LED displays on wheels for maximum attention. Visibility that moves with the city.",
//       points: ["LED Displays", "Moving Media"],
//       className: "md:col-span-1 bg-[#1A1A1D] border-pink-900/30",
//       accent: "bg-[#E91E63]"
//     },
//     {
//       title: "Television Ads",
//       icon: <Tv className="text-[#0083B0]" size={28} />,
//       desc: "TV spots and broadcast campaigns for mass reach and brand credibility.",
//       points: ["National TV", "Regional Ads"],
//       className: "md:col-span-1 bg-[#1A1A1D] border-blue-900/30",
//       accent: "bg-[#0083B0]"
//     },
//     {
//       title: "BTL – Retail Branding",
//       icon: <Store className="text-[#0083B0]" size={28} />,
//       desc: "In-store branding, POS, and retail activation to influence buyers at the point of sale.",
//       points: ["POSM", "Store Signage"],
//       className: "md:col-span-1 bg-[#1A1A1D] border-blue-900/30",
//       accent: "bg-[#0083B0]"
//     },
//     {
//       title: "Acrylic & Glow Sign Boards",
//       icon: <Maximize className="text-[#FFD700]" size={28} />,
//       desc: "Illuminated signboards and acrylic displays. High-quality fabrication for premium looks.",
//       points: ["LED Boards", "3D Acrylic"],
//       className: "md:col-span-2 bg-[#1A1A1D] border-yellow-900/30",
//       accent: "bg-[#FFD700]"
//     }
//   ];

//   return (
//     <section className="py-24 bg-[#0F0F12] relative overflow-hidden">
//       {/* Background Decorative Blurs */}
//       <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-900/20 blur-[120px] rounded-full"></div>
//       <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-pink-900/20 blur-[100px] rounded-full"></div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
//         {/* Header */}
//         <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
//           <div className="max-w-2xl">
//             <h2 className="text-4xl md:text-7xl font-bold text-white leading-tight mb-4">
//               What we do
//             </h2>
//             <p className="text-gray-400 text-lg leading-relaxed">
//               Ad Motion offers the desired multi-service solutions to its customers in all areas 
//               under one roof across India. We are known for our creative work in every field.
//             </p>
//           </div>
//           <div className="hidden md:block">
//             <Megaphone className="text-gray-700 animate-pulse" size={60} />
//           </div>
//         </div>

//         {/* Bento Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {services.map((service, index) => (
//             <div 
//               key={index}
//               className={`group relative p-8 rounded-[2rem] border transition-all duration-500 hover:scale-[1.02] overflow-hidden ${service.className}`}
//             >
//               {/* Hover Glow */}
//               <div className={`absolute -right-10 -top-10 w-32 h-32 blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-700 ${service.accent}`}></div>

//               <div className="flex justify-between items-start mb-8">
//                 <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:bg-white/10 transition-colors">
//                   {service.icon}
//                 </div>
//                 <ArrowUpRight className="text-gray-600 group-hover:text-white transition-colors" size={24} />
//               </div>

//               <div className="space-y-4">
//                 <h3 className="text-2xl font-bold text-white">{service.title}</h3>
//                 <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
                
//                 <div className="flex flex-wrap gap-2 pt-4">
//                   {service.points.map((pt, i) => (
//                     <span key={i} className="px-3 py-1 bg-white/5 border border-white/5 rounded-full text-[10px] font-bold text-gray-300 uppercase tracking-widest">
//                       {pt}
//                     </span>
//                   ))}
//                 </div>
//               </div>

//               {/* Accent Line */}
//               <div className={`absolute bottom-0 left-0 h-1 transition-all duration-700 w-0 group-hover:w-full ${service.accent}`}></div>
//             </div>
//           ))}

//           {/* CTA Card */}
//           <div className="md:col-span-3 mt-6 p-[1px] bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700] rounded-[2rem]">
//             <div className="bg-[#1A1A1D] rounded-[1.95rem] p-10 flex flex-col md:flex-row items-center justify-between gap-8">
//               <div>
//                 <h3 className="text-2xl font-bold text-white">Scale your brand with Ad Motion</h3>
//                 <p className="text-gray-400">Trusted by brands across India for innovative advertising.</p>
//               </div>
//               <button className="bg-white text-black px-8 py-4 rounded-xl font-bold hover:bg-orange-500 hover:text-white transition-all shadow-lg">
//                 Let's Discuss Your Project
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ServicesSection;


// import React from 'react';
// import { 
//   Share2, Search, MousePointer2, ArrowUpRight, 
//   Monitor, Tv, Radio, Truck, Layout, 
//   Maximize, Highlighter, Store 
// } from 'lucide-react';

// const ServicesSection = () => {
//   const services = [
//     {
//       title: "Outdoor Advertising (OOH)",
//       icon: <Maximize className="text-[#E91E63]" size={28} />,
//       desc: "Billboards, hoardings & high-impact outdoor media. Your all-in-one solution for planning and executing OOH campaigns.",
//       className: "md:col-span-2 bg-gradient-to-br from-white to-pink-50/30",
//       accent: "bg-[#E91E63]"
//     },
//     {
//       title: "Cinema Advertisement",
//       icon: <Monitor className="text-[#0083B0]" size={28} />,
//       desc: "Big-screen impact before the show. Reach captive audiences at cinemas and multiplexes.",
//       className: "md:col-span-1 bg-gradient-to-br from-white to-blue-50/30",
//       accent: "bg-[#0083B0]"
//     },
//     {
//       title: "Radio Advertising",
//       icon: <Radio className="text-[#FFD700]" size={28} />,
//       desc: "Sound that reaches your audience wherever they are with engaging audio spots.",
//       className: "md:col-span-1 bg-gradient-to-br from-white to-yellow-50/30",
//       accent: "bg-[#FFD700]"
//     },
//     {
//       title: "Mobile Van Ads",
//       icon: <Truck className="text-orange-500" size={28} />,
//       desc: "Mobile visibility that moves with the city. Perfect for hyper-local targeting.",
//       className: "md:col-span-1 bg-gradient-to-br from-white to-orange-50/30",
//       accent: "bg-orange-500"
//     },
//     {
//       title: "Television Ads",
//       icon: <Tv className="text-purple-600" size={28} />,
//       desc: "TV spots and broadcast campaigns for mass reach and brand storytelling.",
//       className: "md:col-span-1 bg-gradient-to-br from-white to-purple-50/30",
//       accent: "bg-purple-600"
//     },
//     {
//       title: "LED Van Advertisement",
//       icon: <Highlighter className="text-green-600" size={28} />,
//       desc: "Dynamic LED displays on wheels for maximum attention during events and roadshows.",
//       className: "md:col-span-1 bg-gradient-to-br from-white to-green-50/30",
//       accent: "bg-green-600"
//     },
//     {
//       title: "BTL – Retail Branding",
//       icon: <Store className="text-indigo-600" size={28} />,
//       desc: "In-store branding, POS, and retail activation to drive on-spot conversions.",
//       className: "md:col-span-1 bg-gradient-to-br from-white to-indigo-50/30",
//       accent: "bg-indigo-600"
//     },
//     {
//       title: "Acrylic & Glow Boards",
//       icon: <Layout className="text-rose-500" size={28} />,
//       desc: "Illuminated signboards and premium acrylic displays for 24/7 visibility.",
//       className: "md:col-span-1 bg-gradient-to-br from-white to-rose-50/30",
//       accent: "bg-rose-500"
//     },
//     {
//       title: "Digital & Social Media",
//       icon: <Share2 className="text-[#0083B0]" size={28} />,
//       desc: "Dominate digital platforms with SEO, Social Media, and Performance Marketing.",
//       className: "md:col-span-3 bg-gradient-to-br from-white via-blue-50/20 to-orange-50/20",
//       accent: "bg-gradient-to-r from-[#0083B0] to-orange-500"
//     }
//   ];

//   return (
//     <section className="py-24 bg-[#FCFCFD] relative overflow-hidden">
//       {/* Decorative Accents */}
//       <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-50/50 blur-[120px] rounded-full -mr-20 -mt-20"></div>
//       <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-orange-50/50 blur-[100px] rounded-full -ml-20 -mb-20"></div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
//         {/* Header */}
//         <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
//           <div className="max-w-2xl">
//             <span className="inline-block px-4 py-1.5 rounded-full bg-white text-slate-600 text-xs font-bold uppercase tracking-widest mb-4 border border-gray-100 shadow-sm">
//               What We Do
//             </span>
//             <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-[1.1]">
//               Full-Service Solutions<br /> 
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0083B0] to-orange-500">
//                 Under One Roof.
//               </span>
//             </h2>
//           </div>
//           <p className="text-gray-500 text-lg md:max-w-sm font-medium">
//             Ad Motion offers desired multi-service solutions across India, known for creative excellence in every field.
//           </p>
//         </div>

//         {/* Services Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {services.map((service, index) => (
//             <div 
//               key={index}
//               className={`group relative p-8 rounded-[2rem] border border-gray-100 bg-white shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-1 overflow-hidden ${service.className}`}
//             >
//               {/* Background Glow on Hover */}
//               <div className={`absolute -right-10 -top-10 w-32 h-32 blur-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500 ${service.accent}`}></div>

//               <div className="flex justify-between items-start mb-6">
//                 <div className="p-3 bg-gray-50 rounded-xl group-hover:scale-110 group-hover:bg-white transition-all duration-500 shadow-sm">
//                   {service.icon}
//                 </div>
//                 <ArrowUpRight className="text-gray-300 group-hover:text-slate-900 transition-colors" size={20} />
//               </div>

//               <div className="space-y-3">
//                 <h3 className="text-xl font-bold text-slate-900">{service.title}</h3>
//                 <p className="text-gray-500 text-sm leading-relaxed">{service.desc}</p>
//               </div>

//               {/* Bottom Line Accent */}
//               <div className={`absolute bottom-0 left-0 h-1 transition-all duration-500 w-0 group-hover:w-full ${service.accent}`}></div>
//             </div>
//           ))}

//           {/* CTA Card */}
//           <div className="md:col-span-3 mt-4 p-[1px] bg-gradient-to-r from-[#0083B0] to-orange-500 rounded-[2rem]">
//             <div className="bg-white rounded-[1.95rem] p-10 flex flex-col md:flex-row items-center justify-between gap-8">
//               <div>
//                 <h3 className="text-2xl font-bold text-slate-900">Ready to boost your brand visibility?</h3>
//                 <p className="text-gray-500">From OOH to Digital, we've got you covered.</p>
//               </div>
//               <button className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-orange-500 hover:scale-105 transition-all shadow-lg shadow-slate-200">
//                 Start a Project
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ServicesSection;




import { 
  Tv, Radio, Monitor, Maximize, 
  Truck, Store, Layers, ArrowUpRight, Send
} from 'lucide-react';
import { useContactFormContext } from '../../context/ContactFormContext';

const ServicesSection = () => {
  const { openForm } = useContactFormContext();
  const services = [
    {
      title: "Outdoor Advertising (OOH)",
      icon: <Layers className="text-orange-500" size={28} />,
      desc: "Billboards, hoardings & high-impact outdoor media. Your all-in-one solution for planning and executing OOH campaigns.",
      points: ["Billboards", "Hoardings", "Unipoles"],
      className: "md:col-span-2 bg-white border-gray-100 shadow-sm",
      accent: "bg-orange-500"
    },
    {
      title: "Cinema Advertising",
      icon: <Monitor className="text-blue-600" size={28} />,
      desc: "Big-screen impact before the show. Reach captive audiences at cinemas and multiplexes.",
      points: ["Multiplexes", "On-Screen Ads"],
      className: "md:col-span-1 bg-white border-gray-100 shadow-sm",
      accent: "bg-blue-600"
    },
    {
      title: "Radio Advertising",
      icon: <Radio className="text-pink-600" size={28} />,
      desc: "Sound that reaches your audience wherever they are. High-frequency audio spots.",
      points: ["FM Channels", "Audio Jingles"],
      className: "md:col-span-1 bg-white border-gray-100 shadow-sm",
      accent: "bg-pink-600"
    },
    {
      title: "Mobile Van & LED Van",
      icon: <Truck className="text-yellow-500" size={28} />,
      desc: "Dynamic LED displays on wheels for maximum attention. Visibility that moves with the city.",
      points: ["LED Displays", "Moving Media"],
      className: "md:col-span-1 bg-white border-gray-100 shadow-sm",
      accent: "bg-yellow-500"
    },
    {
      title: "Television Ads",
      icon: <Tv className="text-blue-600" size={28} />,
      desc: "TV spots and broadcast campaigns for mass reach and brand credibility.",
      points: ["National TV", "Regional Ads"],
      className: "md:col-span-1 bg-white border-gray-100 shadow-sm",
      accent: "bg-blue-600"
    },
    {
      title: "BTL – Retail Branding",
      icon: <Store className="text-pink-600" size={28} />,
      desc: "In-store branding, POS, and retail activation to influence buyers at the point of sale.",
      points: ["POSM", "Store Signage"],
      className: "md:col-span-1 bg-white border-gray-100 shadow-sm",
      accent: "bg-pink-600"
    },
    {
      title: "Acrylic & Glow Sign Boards",
      icon: <Maximize className="text-yellow-600" size={28} />,
      desc: "Illuminated signboards and acrylic displays. High-quality fabrication for premium looks.",
      points: ["LED Boards", "3D Acrylic"],
      className: "md:col-span-2 bg-white border-gray-100 shadow-sm",
      accent: "bg-yellow-600"
    }
  ];

  return (
    <section className="py-24 bg-[#F8FAFC] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-50/50 blur-[120px] rounded-full -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-orange-50/50 blur-[100px] rounded-full -ml-20 -mb-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white text-slate-600 text-xs font-bold uppercase tracking-widest mb-4 border border-gray-100 shadow-sm">
              What We Do
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-[1.1]">
              Full-Service Solutions<br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700]">
                Under One Roof.
              </span>
            </h2>
          </div>
          <p className="text-gray-500 text-lg md:max-w-sm font-medium">
            Ad Motion offers desired multi-service solutions across India, known for creative excellence in every field.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`group relative p-8 rounded-[2rem] border transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-gray-200/50 overflow-hidden ${service.className}`}
            >
              {/* Hover Glow Effect */}
              <div className={`absolute -right-10 -top-10 w-32 h-32 blur-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-700 ${service.accent}`}></div>

              <div className="flex justify-between items-start mb-8">
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 group-hover:bg-white transition-colors">
                  {service.icon}
                </div>
                <ArrowUpRight className="text-gray-300 group-hover:text-orange-500 transition-colors" size={24} />
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-slate-800">{service.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{service.desc}</p>
                
                <div className="flex flex-wrap gap-2 pt-4">
                  {service.points.map((pt, i) => (
                    <span key={i} className="px-3 py-1 bg-slate-50 border border-slate-100 rounded-full text-[10px] font-bold text-slate-600 uppercase tracking-widest">
                      {pt}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => openForm(service.title)}
                  className="mt-2 inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-3 text-xs font-black uppercase tracking-widest text-white transition hover:bg-[#E91E63]"
                >
                  <Send size={14} />
                  Enquire Now
                </button>
              </div>

              {/* Bottom Accent Line */}
              <div className={`absolute bottom-0 left-0 h-1.5 transition-all duration-700 w-0 group-hover:w-full ${service.accent}`}></div>
            </div>
          ))}

          {/* CTA Card with Orange 500 vibe */}
          <div className="md:col-span-3 mt-6 p-[4px] bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700] rounded-[2.5rem] shadow-xl shadow-orange-200/40">
            <div className="bg-white rounded-[2.45rem] p-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <h3 className="text-3xl font-bold text-slate-900">Scale your brand with Ad Motion</h3>
                <p className="text-slate-500 mt-2">Trusted by brands across India for innovative advertising.</p>
              </div>
              <button 
                onClick={openForm}
                className=" bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700] text-white px-10 py-4 rounded-2xl font-bold hover:bg-slate-900 transition-all transform hover:-translate-y-1 shadow-lg shadow-orange-500/20">
                Let's Discuss Your Project
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
