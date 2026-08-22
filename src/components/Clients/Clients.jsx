import React from 'react';
import { Rocket, Store, ShoppingBag, GraduationCap, ArrowUpRight } from 'lucide-react';

const Clients = () => {
  const clients = [
    {
      title: "Startups",
      desc: "Scaling innovative ideas into market-leading brands with rapid growth strategies.",
      icon: <Rocket className="text-orange-500" size={32} />,
      bg: "hover:bg-orange-50/50"
    },
    {
      title: "Local Businesses",
      desc: "Helping salons, cafes, and gyms dominate their local market and fill their calendars.",
      icon: <Store className="text-[#0083B0]" size={32} />,
      bg: "hover:bg-blue-50/50"
    },
    {
      title: "E-commerce Brands",
      desc: "Optimizing funnels and ads to turn every click into a loyal, paying customer.",
      icon: <ShoppingBag className="text-[#E91E63]" size={32} />,
      bg: "hover:bg-pink-50/50"
    },
    {
      title: "Coaches & Influencers",
      desc: "Building personal authority and automated systems to monetize your expertise.",
      icon: <GraduationCap className="text-[#FFD700]" size={32} />,
      bg: "hover:bg-yellow-50/50"
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Royal Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h4 className="text-orange-500 font-black uppercase tracking-[0.3em] text-xs mb-4">Strategic Partnerships</h4>
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight">
              Who We <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-orange-500">
                Work With
              </span>
            </h2>
          </div>
          <div className="pb-2">
            <p className="text-gray-500 text-xl font-medium max-w-sm border-l-4 border-orange-500 pl-6">
              Tailored digital growth for businesses of all sizes, from local roots to global scales.
            </p>
          </div>
        </div>

        {/* Client Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {clients.map((client, index) => (
            <div 
              key={index}
              className={`group relative p-10 bg-white rounded-[2.5rem] border border-gray-100 transition-all duration-500 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-3 ${client.bg}`}
            >
              {/* Icon & Arrow */}
              <div className="flex justify-between items-start mb-10">
                <div className="p-4 bg-white rounded-2xl shadow-sm border border-gray-50 group-hover:scale-110 transition-transform duration-500">
                  {client.icon}
                </div>
                <div className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-300 group-hover:bg-slate-900 group-hover:text-white transition-all duration-500">
                  <ArrowUpRight size={20} />
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-slate-900">{client.title}</h3>
                <p className="text-gray-500 leading-relaxed font-medium">
                  {client.desc}
                </p>
              </div>

              {/* Hover Decorative Element */}
              <div className="absolute bottom-6 right-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-4xl font-black text-slate-900/5">AdMotion</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Callout */}
        <div className="mt-20 p-12  bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700] rounded-[3rem] relative overflow-hidden text-center md:text-left">
          {/* Decorative Glow */}
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-orange-500/20 blur-[80px] rounded-full"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-3xl font-bold text-black mb-2">Ready to be our next success story?</h3>
              <p className="text-gray-900 text-lg">Join the elite brands growing with AdMotion.</p>
            </div>
            {/* <button className="px-10 py-5 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-black hover:scale-105 transition-all shadow-2xl">
  Get Started for Free
</button> */}
            <button className="px-10 py-5 bg-gradient-to-r from-[#004E64] to-[#9C1B4D] text-white rounded-2xl font-bold text-lg hover:scale-105 transition-all shadow-xl">
              Get Started for Free
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;