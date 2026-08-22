import React from 'react';
import { Target, TrendingUp, Zap, ShieldCheck } from 'lucide-react';

const AboutSection = () => {
  const stats = [
    { label: "Business Growth", value: "150%", icon: <TrendingUp className="text-[#0083B0]" /> },
    { label: "Success Mission", value: "100%", icon: <Target className="text-[#E91E63]" /> },
    { label: "Expert Support", value: "24/7", icon: <Zap className="text-[#FFD700]" /> },
  ];

  return (
    <section id="about" className="py-16 sm:py-20 md:py-24 bg-white overflow-hidden scroll-mt-24 sm:scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-center">
          
          {/* Right Side: Content - Shows First on Mobile */}
          <div className="lg:col-start-2 order-first lg:order-last space-y-6 sm:space-y-8">
            <div className="space-y-3 sm:space-y-4">
              <h4 className="text-pink-500 font-bold uppercase tracking-[0.2em] text-xs sm:text-sm">Who We Are</h4>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold text-slate-900 leading-tight">
                Empowering Your Brand with <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700]">Strategic Innovation</span>
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
                AdMotion is a full-service digital marketing agency that helps businesses grow online. We specialize in creating strategies that attract customers, increase engagement, and drive measurable results.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 pt-4 sm:pt-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center p-2 sm:p-3 md:p-4 rounded-lg sm:rounded-2xl bg-gray-50 hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-gray-100">
                  <div className="flex justify-center mb-1.5 sm:mb-2">{stat.icon}</div>
                  <div className="text-xl sm:text-2xl font-bold text-slate-900">{stat.value}</div>
                  <div className="text-[10px] sm:text-xs text-gray-500 font-semibold uppercase tracking-tighter">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Final CTA link */}
            <div className="pt-4 sm:pt-6">
              <button className="group flex items-center gap-2 sm:gap-3 text-base sm:text-lg font-bold text-slate-900 hover:text-orange-500 transition-colors">
                Learn more about our process
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-orange-50 group-hover:bg-orange-500 group-hover:text-white flex items-center justify-center transition-all flex-shrink-0">
                  <TrendingUp size={16} className="sm:w-5 md:w-5" />
                </div>
              </button>
            </div>
          </div>
          
          {/* Left Side: Image/Visual with Glassmorphism Overlay - Shows Last on Mobile */}
          <div className="relative lg:col-start-1 order-last lg:order-first">
            <div className="absolute -top-10 -left-10 w-40 sm:w-48 md:w-56 lg:w-64 h-40 sm:h-48 md:h-56 lg:h-64 bg-orange-100 rounded-full blur-3xl opacity-50"></div>
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg sm:shadow-xl md:shadow-2xl border border-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2070" 
                alt="AdMotion Team" 
                className="w-full h-auto sm:h-80 md:h-96 lg:h-[500px] object-cover"
              />
              {/* Glassmorphism Card Overlay */}
              <div className="absolute bottom-3 sm:bottom-4 md:bottom-6 left-3 sm:left-4 md:left-6 right-3 sm:right-4 md:right-6 p-3 sm:p-4 md:p-6 bg-white/80 backdrop-blur-md rounded-xl sm:rounded-2xl border border-white/20 shadow-lg sm:shadow-xl">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="p-2 sm:p-3 bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700] font-bold rounded-lg text-white flex-shrink-0">
                    <ShieldCheck size={18} className="sm:w-6 md:w-6" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-gray-900 uppercase tracking-widest">Trusted Agency</p>
                    <p className="text-[10px] sm:text-xs text-gray-500">Helping brands scale since 2024</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Mission Box */}
            <div className="mt-6 sm:mt-8 p-4 sm:p-6 md:p-8 bg-gradient-to-br from-gray-50 to-white border-l-4 border-orange-500 rounded-xl shadow-sm">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">Our Mission is Simple:</h3>
              <p className="text-base sm:text-lg md:text-xl text-slate-700 italic font-medium">
                "Turn your online presence into a <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700]">powerful revenue-generating machine.</span>"
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;