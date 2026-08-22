
// import React from 'react';
// import { Quote, Star, ArrowLeft, ArrowRight } from 'lucide-react';

// const TestimonialsSection = () => {
//   const testimonials = [
//     {
//       name: "Rajesh Malhotra",
//       role: "Marketing Director, Luxora Group",
//       content: "Ad Motion transformed our outdoor presence. The LED Van campaigns in Lucknow were a game-changer for our festive sales. Truly a premium experience.",
//       image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&h=150&auto=format&fit=crop",
//       rating: 5
//     },
//     {
//       name: "Sneha Kapoor",
//       role: "Founder, Bloom Retail",
//       content: "The attention to detail in our acrylic signboards was impressive. They understood our 'Royal' brand identity and delivered exactly what we envisioned.",
//       image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop",
//       rating: 5
//     },
//     {
//       name: "Vikram Singh",
//       role: "Operations Head, Velocity Motors",
//       content: "Working with Ad Motion for our Cinema Ads was seamless. Their team handles everything from planning to execution with absolute professionalism.",
//       image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&h=150&auto=format&fit=crop",
//       rating: 5
//     }
//   ];

//   return (
//     <section className="py-24 bg-white relative overflow-hidden">
//       {/* Soft Background Accents */}
//       <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-orange-100/30 blur-[100px] rounded-full"></div>
      
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
//         {/* Header Area */}
//         <div className="flex flex-col md:flex-row justify-between items-center mb-16 text-center md:text-left">
//           <div className="max-w-xl">
//             <span className="text-orange-500 font-bold uppercase tracking-[0.2em] text-xs">Testimonials</span>
//             <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mt-4 leading-tight">
//               What our <span className="text-orange-500 italic">Partners</span> say.
//             </h2>
//           </div>
//           <div className="mt-8 md:mt-0 flex gap-4">
//             <button className="p-4 rounded-full border border-slate-200 text-slate-400 hover:border-orange-500 hover:text-orange-500 transition-all">
//               <ArrowLeft size={24} />
//             </button>
//             <button className="p-4 rounded-full bg-slate-900 text-white hover:bg-orange-500 transition-all shadow-lg shadow-orange-200">
//               <ArrowRight size={24} />
//             </button>
//           </div>
//         </div>

//         {/* Testimonials Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {testimonials.map((t, index) => (
//             <div 
//               key={index} 
//               className="group relative bg-[#F8FAFC] p-10 rounded-[2.5rem] border border-slate-100 transition-all duration-500 hover:bg-white hover:shadow-2xl hover:shadow-slate-200/50 hover:-translate-y-2"
//             >
//               {/* Floating Quote Icon */}
//               <div className="absolute -top-5 right-10 p-4 bg-white rounded-2xl shadow-md border border-slate-50 group-hover:bg-orange-500 transition-colors duration-500">
//                 <Quote className="text-orange-500 group-hover:text-white transition-colors" size={24} fill="currentColor" />
//               </div>

//               {/* Rating */}
//               <div className="flex gap-1 mb-6">
//                 {[...Array(t.rating)].map((_, i) => (
//                   <Star key={i} size={16} className="fill-orange-500 text-orange-500" />
//                 ))}
//               </div>

//               {/* Feedback Content */}
//               <p className="text-slate-600 text-lg leading-relaxed mb-8 italic">
//                 "{t.content}"
//               </p>

//               {/* User Info */}
//               <div className="flex items-center gap-4 border-t border-slate-200/60 pt-8">
//                 <img 
//                   src={t.image} 
//                   alt={t.name} 
//                   className="w-14 h-14 rounded-2xl object-cover ring-4 ring-white shadow-sm"
//                 />
//                 <div>
//                   <h4 className="font-bold text-slate-900 text-lg">{t.name}</h4>
//                   <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">{t.role}</p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Trust Badge / Stats */}
//         <div className="mt-20 pt-10 border-t border-slate-100 flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
//            <p className="text-slate-500 font-semibold tracking-widest text-sm">TRUSTED BY 200+ NATIONAL BRANDS</p>
//            <div className="flex gap-8 items-center font-bold text-2xl text-slate-300">
//               <span>RELIANCE</span>
//               <span>TATA</span>
//               <span>SAMSUNG</span>
//               <span>LG</span>
//            </div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default TestimonialsSection;


// import React from 'react';
// import { Quote, Star, ArrowUpRight } from 'lucide-react';

// const TestimonialsWave = () => {
//   const testimonials = [
//     {
//       name: "Rajesh Malhotra",
//       role: "Marketing Director",
//       content: "Ad Motion transformed our outdoor presence. The LED Van campaigns were a game-changer for our festive sales.",
//       image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&h=150&auto=format&fit=crop",
//       offset: "md:mt-0" // Sabse upar
//     },
//     {
//       name: "Sneha Kapoor",
//       role: "Founder, Bloom Retail",
//       content: "The attention to detail in our signboards was impressive. They understood our 'Royal' brand identity perfectly.",
//       image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop",
//       offset: "md:mt-24" // Niche wave create karne ke liye
//     },
//     {
//       name: "Vikram Singh",
//       role: "Operations Head",
//       content: "Working with Ad Motion for our Cinema Ads was seamless. Professionalism at its best in every step.",
//       image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&h=150&auto=format&fit=crop",
//       offset: "md:mt-12" // Beech mein wave balance karne ke liye
//     }
//   ];

//   return (
//     <section className="py-32 bg-white relative overflow-hidden">
//       {/* Decorative Background Elements */}
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-5 pointer-events-none">
//         <svg viewBox="0 0 1440 320" className="absolute top-20 w-full">
//           <path fill="#f97316" d="M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,149.3C672,149,768,203,864,218.7C960,235,1056,213,1152,181.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
//         </svg>
//       </div>

//       <div className="max-w-7xl mx-auto px-6 relative z-10">
//         <div className="text-center mb-20">
//           <h2 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 tracking-tight">
//             Client <span className="text-orange-500 italic underline decoration-orange-200">Stories</span>
//           </h2>
//           <p className="text-slate-500 text-lg max-w-xl mx-auto">
//             Experience the impact we've created for brands across India through premium advertising.
//           </p>
//         </div>

//         {/* Wave Layout Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 min-h-[600px]">
//           {testimonials.map((t, index) => (
//             <div 
//               key={index} 
//               className={`${t.offset} group relative bg-white p-10 rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-50 transition-all duration-700 hover:shadow-orange-100 hover:-translate-y-4 h-fit`}
//             >
//               {/* Top Accent Icon */}
//               <div className="flex justify-between items-start mb-8">
//                 <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all duration-500">
//                   <Quote size={20} fill="currentColor" />
//                 </div>
//                 <div className="flex gap-0.5">
//                   {[...Array(5)].map((_, i) => (
//                     <Star key={i} size={14} className="fill-orange-400 text-orange-400" />
//                   ))}
//                 </div>
//               </div>

//               {/* Content */}
//               <p className="text-slate-700 text-xl leading-relaxed font-medium mb-10">
//                 "{t.content}"
//               </p>

//               {/* Profile Section */}
//               <div className="flex items-center gap-4">
//                 <div className="relative">
//                   <img 
//                     src={t.image} 
//                     alt={t.name} 
//                     className="w-16 h-16 rounded-full object-cover ring-4 ring-orange-50"
//                   />
//                   <div className="absolute -bottom-1 -right-1 bg-white p-1 rounded-full shadow-sm">
//                     <div className="w-4 h-4 bg-orange-500 rounded-full" />
//                   </div>
//                 </div>
//                 <div>
//                   <h4 className="font-bold text-slate-900 text-lg">{t.name}</h4>
//                   <p className="text-orange-500 text-sm font-bold tracking-wide uppercase">{t.role}</p>
//                 </div>
//               </div>

//               {/* Decorative Corner Element */}
//               <div className="absolute top-6 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
//                 <ArrowUpRight className="text-slate-200" size={32} />
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TestimonialsWave;

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Quote, Star, ArrowRight , ArrowLeft } from 'lucide-react';

// Swiper styles import
import 'swiper/css';
import 'swiper/css/pagination';

const TestimonialSlider = () => {
  const testimonials = [
    { name: "Aditya Yadav", role: "Developer", content: "The UI design is absolute masterpiece! Exactly what I needed.", offset: "mt-0" },
    { name: "Rajesh Singh", role: "CEO, Luxora", content: "Professional team and high-quality outdoor media execution.", offset: "mt-16" },
    { name: "Sneha Kapoor", role: "Marketing Head", content: "The best branding agency in Lucknow, hands down.", offset: "mt-8" },
    { name: "Vikram Malhotra", role: "Operations", content: "Our cinema ads reach increased by 40% with Ad Motion.", offset: "mt-20" },
    { name: "Amit Sharma", role: "Retail Owner", content: "The acrylic glow boards are stunning and very durable.", offset: "mt-4" },
    { name: "Priya Verma", role: "Founder", content: "Excellent service and creative approach to every project.", offset: "mt-24" },
    { name: "Karan Johar", role: "Director", content: "Impactful storytelling through their digital campaigns.", offset: "mt-12" },
    { name: "Sonia Gandhi", role: "Manager", content: "Timely delivery and premium quality work always.", offset: "mt-6" },
    { name: "Rahul Gupta", role: "Entrepreneur", content: "Ad Motion is our go-to partner for all BTL activities.", offset: "mt-14" },
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">

    <div className="max-w-[1400px] mx-auto px-4">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-orange-100/30 blur-[100px] rounded-full"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Area */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 text-center md:text-left">
          <div className="max-w-xl">
            <span className="text-orange-500 font-bold uppercase tracking-[0.2em] text-xs">Testimonials</span>
            <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mt-4 leading-tight">
              What our <span className=" text-transparent bg-clip-text  bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700]  italic">Partners</span> say.
            </h2>
          </div>
          <div className="mt-8 md:mt-0 flex gap-4">
            <button className="p-4 rounded-full border border-slate-200 text-slate-400 hover:border-orange-500 hover:text-orange-500 transition-all">
              <ArrowLeft size={24} />
            </button>
            <button className="p-4 rounded-full bg-slate-900 text-white hover:bg-orange-500 transition-all shadow-lg shadow-orange-200">
              <ArrowRight size={24} />
            </button>
          </div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-5 pointer-events-none">
        <svg viewBox="0 0 1440 320" className="absolute top-20 w-full">
          <path fill="#f97316" d="M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,149.3C672,149,768,203,864,218.7C960,235,1056,213,1152,181.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
        </div>
           <p className="text-slate-500 text-lg max-w-xl mx-auto">
           Experience the impact we've created for brands across India through premium advertising.
          </p>
        {/* Swiper Slider */}
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true, dynamicBullets: true }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
          className="pb-20 !overflow-visible"
        >
          {testimonials.map((t, index) => (
            <SwiperSlide key={index}>
              <div className={`
                ${t.offset} 
                group bg-white p-8 rounded-[2.5rem] border border-slate-100 
                shadow-[0_15px_40px_rgba(0,0,0,0.04)] 
                transition-all duration-500 hover:shadow-orange-100 
                hover:-translate-y-2 flex flex-col justify-between h-[380px]
              `}>
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <div className="p-3 bg-orange-50 rounded-2xl text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                      <Quote size={20} fill="currentColor" />
                    </div>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} className="fill-pink-400 text-orange-400" />
                      ))}
                    </div>
                  </div>

                  <p className="text-slate-600 text-lg leading-relaxed italic">
                    "{t.content}"
                  </p>
                </div>

                <div className="flex items-center gap-4 border-t border-slate-50 pt-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700] rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{t.name}</h4>
                    <p className="text-slate-400 text-xs uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
       {/* Trust Badge / Stats */}
        <div className="mt-20 pt-10 border-t border-slate-100 flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
           <p className="text-slate-500 font-semibold tracking-widest text-sm">TRUSTED BY 200+ NATIONAL BRANDS</p>
           <div className="flex gap-8 items-center font-bold text-2xl text-slate-300">
              <span>RELIANCE</span>
              <span>TATA</span>
              <span>SAMSUNG</span>
              <span>LG</span>
              <span>TANISHQ</span>
              <span>PANTALOONS</span>
           </div>
        </div>
       {/* Custom Styles for Pagination */}
      <style jsx global>{`
        .swiper-pagination-bullet-active {
          background: #f97316 !important;
          width: 25px !important;
          border-radius: 10px !important;
        }
        .swiper-slide {
          height: auto !important;
        }
      `}</style>
      </div>
    </section>
  );
};

export default TestimonialSlider;