// // // // import React from 'react';
// // // // import { Mail, Phone, MapPin, Send, MessageSquare, Clock, Globe } from 'lucide-react';

// // // // const ContactPage = () => {
// // // //   return (
// // // //     <div className="min-h-screen bg-[#FCFCFD] pt-28 pb-20">
// // // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
// // // //         {/* Header Section */}
// // // //         <div className="text-center max-w-3xl mx-auto mb-20">
// // // //           <span className="text-orange-500 font-black uppercase tracking-[0.4em] text-xs">Get In Touch</span>
// // // //           <h1 className="text-5xl md:text-7xl font-black text-slate-900 mt-4 mb-6">
// // // //             Let’s Build Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0083B0] to-orange-500">Legacy.</span>
// // // //           </h1>
// // // //           <p className="text-gray-500 text-xl font-medium leading-relaxed">
// // // //             Have a project in mind or just want to say hi? We’re always ready to discuss your next big growth move.
// // // //           </p>
// // // //         </div>

// // // //         <div className="grid lg:grid-cols-3 gap-12">
          
// // // //           {/* Left Side: Contact Info Cards */}
// // // //           <div className="lg:col-span-1 space-y-6">
// // // //             {/* Address Card */}
// // // //             <div className="p-8 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 group">
// // // //               <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500 mb-6 group-hover:scale-110 transition-transform">
// // // //                 <MapPin size={28} />
// // // //               </div>
// // // //               <h4 className="text-xl font-bold text-slate-900 mb-2">Our Office</h4>
// // // //               <p className="text-gray-500 font-medium leading-relaxed">
// // // //                 Lucknow, Uttar Pradesh,<br /> India - 226001
// // // //               </p>
// // // //             </div>

// // // //             {/* Contact Details Card */}
// // // //             <div className="p-8 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 group">
// // // //               <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-[#0083B0] mb-6 group-hover:scale-110 transition-transform">
// // // //                 <Phone size={28} />
// // // //               </div>
// // // //               <h4 className="text-xl font-bold text-slate-900 mb-2">Contact Details</h4>
// // // //               <div className="space-y-2">
// // // //                 <p className="text-gray-500 font-medium flex items-center gap-2 hover:text-orange-500 cursor-pointer transition-colors">
// // // //                   <Mail size={16} /> hello@admotion.in
// // // //                 </p>
// // // //                 <p className="text-gray-500 font-medium flex items-center gap-2 hover:text-orange-500 cursor-pointer transition-colors">
// // // //                   <Phone size={16} /> +91 12345 67890
// // // //                 </p>
// // // //               </div>
// // // //             </div>

// // // //             {/* Work Hours Card */}
// // // //             <div className="p-8 bg-slate-900 rounded-[2.5rem] text-white relative overflow-hidden group">
// // // //               <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 blur-3xl rounded-full"></div>
// // // //               <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-orange-500 mb-6">
// // // //                 <Clock size={28} />
// // // //               </div>
// // // //               <h4 className="text-xl font-bold mb-2">Work Hours</h4>
// // // //               <p className="text-gray-400 font-medium">Mon - Sat: 10:00 AM - 7:00 PM</p>
// // // //               <p className="text-orange-500 font-bold text-sm mt-2">Closed on Sundays</p>
// // // //             </div>
// // // //           </div>

// // // //           {/* Right Side: Premium Contact Form */}
// // // //           <div className="lg:col-span-2">
// // // //             <div className="bg-white rounded-[3rem] p-8 md:p-12 border border-gray-100 shadow-2xl relative overflow-hidden">
// // // //               <div className="absolute -top-24 -right-24 w-64 h-64 bg-orange-50 rounded-full blur-[80px]"></div>
              
// // // //               <form className="space-y-8 relative z-10">
// // // //                 <div className="grid md:grid-cols-2 gap-8">
// // // //                   <div className="space-y-2">
// // // //                     <label className="text-sm font-black text-slate-900 uppercase tracking-widest ml-1">Full Name</label>
// // // //                     <input 
// // // //                       type="text" 
// // // //                       placeholder="John Doe"
// // // //                       className="w-full bg-gray-50 border border-transparent focus:border-orange-500 focus:bg-white rounded-2xl px-6 py-4 outline-none transition-all font-medium"
// // // //                     />
// // // //                   </div>
// // // //                   <div className="space-y-2">
// // // //                     <label className="text-sm font-black text-slate-900 uppercase tracking-widest ml-1">Email Address</label>
// // // //                     <input 
// // // //                       type="email" 
// // // //                       placeholder="john@example.com"
// // // //                       className="w-full bg-gray-50 border border-transparent focus:border-orange-500 focus:bg-white rounded-2xl px-6 py-4 outline-none transition-all font-medium"
// // // //                     />
// // // //                   </div>
// // // //                 </div>

// // // //                 <div className="grid md:grid-cols-2 gap-8">
// // // //                   <div className="space-y-2">
// // // //                     <label className="text-sm font-black text-slate-900 uppercase tracking-widest ml-1">Phone Number</label>
// // // //                     <input 
// // // //                       type="tel" 
// // // //                       placeholder="+91 00000 00000"
// // // //                       className="w-full bg-gray-50 border border-transparent focus:border-orange-500 focus:bg-white rounded-2xl px-6 py-4 outline-none transition-all font-medium"
// // // //                     />
// // // //                   </div>
// // // //                   <div className="space-y-2">
// // // //                     <label className="text-sm font-black text-slate-900 uppercase tracking-widest ml-1">Subject</label>
// // // //                     <select className="w-full bg-gray-50 border border-transparent focus:border-orange-500 focus:bg-white rounded-2xl px-6 py-4 outline-none transition-all font-medium appearance-none">
// // // //                       <option>General Inquiry</option>
// // // //                       <option>Digital Marketing</option>
// // // //                       <option>SEO Services</option>
// // // //                       <option>Web Development</option>
// // // //                     </select>
// // // //                   </div>
// // // //                 </div>

// // // //                 <div className="space-y-2">
// // // //                   <label className="text-sm font-black text-slate-900 uppercase tracking-widest ml-1">Message</label>
// // // //                   <textarea 
// // // //                     rows="4" 
// // // //                     placeholder="Tell us about your business goals..."
// // // //                     className="w-full bg-gray-50 border border-transparent focus:border-orange-500 focus:bg-white rounded-2xl px-6 py-4 outline-none transition-all font-medium resize-none"
// // // //                   ></textarea>
// // // //                 </div>

// // // //                 <button className="w-full group flex items-center justify-center gap-3 bg-orange-500 text-white py-5 rounded-2xl font-black text-lg hover:bg-orange-600 hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-orange-500/20">
// // // //                   Send Your Message <Send size={20} className="group-hover:translate-x-2 group-hover:-translate-y-1 transition-transform" />
// // // //                 </button>
// // // //               </form>
// // // //             </div>
// // // //           </div>
// // // //         </div>

// // // //         {/* Global Reach Section */}
// // // //         <div className="mt-24 p-12 bg-gray-50 rounded-[3rem] border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8">
// // // //           <div className="flex items-center gap-6">
// // // //             <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-orange-500 shadow-sm">
// // // //               <Globe size={32} />
// // // //             </div>
// // // //             <div>
// // // //               <h3 className="text-2xl font-bold text-slate-900">Serving Globally</h3>
// // // //               <p className="text-gray-500 font-medium">Headquartered in Lucknow, delivering results worldwide.</p>
// // // //             </div>
// // // //           </div>
// // // //           <div className="flex -space-x-4">
// // // //              {/* Decorative Team Faces */}
// // // //              {[1,2,3,4,5].map(i => (
// // // //                <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-gray-300 overflow-hidden">
// // // //                  <img src={`https://i.pravatar.cc/150?u=${i+10}`} alt="team" />
// // // //                </div>
// // // //              ))}
// // // //              <div className="w-12 h-12 rounded-full border-4 border-white bg-orange-500 flex items-center justify-center text-white text-xs font-bold">
// // // //                +15
// // // //              </div>
// // // //           </div>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default ContactPage;



// // // // import React from 'react';
// // // // import { motion } from 'framer-motion';
// // // // import { Mail, Phone, MapPin, Send, ArrowRight, Globe } from 'lucide-react';
// // // // import {FaInstagram, FaLinkedin, FaTwitter, } from  'react-icons/fa';
// // // // const ContactPage = () => {
// // // //   const containerVariants = {
// // // //     hidden: { opacity: 0 },
// // // //     visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
// // // //   };

// // // //   const itemVariants = {
// // // //     hidden: { y: 20, opacity: 0 },
// // // //     visible: { y: 0, opacity: 1 }
// // // //   };

// // // //   return (
// // // //     <div className="min-h-screen bg-white text-slate-900 font-['Poppins'] selection:bg-orange-100">
      
// // // //       {/* Decorative Gradient Blur - Very Subtle */}
// // // //       <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-orange-50/50 blur-[120px] -z-10 rounded-full" />

// // // //       <div className="max-w-7xl mx-auto px-6 pt-32 pb-20">
        
// // // //         {/* Main Grid */}
// // // //         <div className="grid lg:grid-cols-2 gap-20 items-center">
          
// // // //           {/* Left Column: Typography & Info */}
// // // //           <motion.div 
// // // //             variants={containerVariants}
// // // //             initial="hidden"
// // // //             animate="visible"
// // // //           >
// // // //             <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 bg-slate-50 border border-slate-100 rounded-full mb-6">
// // // //               <span className="relative flex h-2 w-2">
// // // //                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
// // // //                 <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
// // // //               </span>
// // // //               <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Available for luxury projects</span>
// // // //             </motion.div>

// // // //             <motion.h1 variants={itemVariants} className="text-7xl md:text-8xl font-black tracking-tighter leading-[0.85] mb-8">
// // // //               Let’s Talk <br />
// // // //               <span className="text-orange-500">Impact.</span>
// // // //             </motion.h1>

// // // //             <motion.p variants={itemVariants} className="text-xl text-slate-500 font-medium max-w-md leading-relaxed mb-12">
// // // //               We bridge the gap between <span className="text-slate-900 underline decoration-orange-500/30 underline-offset-4">vision</span> and <span className="text-slate-900">reality</span>. High-end solutions for elite brands.
// // // //             </motion.p>

// // // //             <motion.div variants={itemVariants} className="space-y-8">
// // // //               <div className="group flex items-start gap-6">
// // // //                 <div className="w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center group-hover:bg-orange-500 transition-all duration-500 shadow-xl shadow-slate-200">
// // // //                   <Mail size={24} />
// // // //                 </div>
// // // //                 <div>
// // // //                   <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Send a Mail</p>
// // // //                   <p className="text-xl font-bold">hello@admotion.in</p>
// // // //                 </div>
// // // //               </div>

// // // //               <div className="group flex items-start gap-6">
// // // //                 <div className="w-14 h-14 bg-white border border-slate-100 rounded-2xl flex items-center justify-center group-hover:border-orange-500 transition-all duration-500 shadow-sm">
// // // //                   <MapPin size={24} className="text-orange-500" />
// // // //                 </div>
// // // //                 <div>
// // // //                   <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Our Base</p>
// // // //                   <p className="text-xl font-bold">Lucknow, India</p>
// // // //                 </div>
// // // //               </div>
// // // //             </motion.div>
// // // //           </motion.div>

// // // //           {/* Right Column: The "Royal" Form */}
// // // //           <motion.div 
// // // //             initial={{ opacity: 0, x: 50 }}
// // // //             animate={{ opacity: 1, x: 0 }}
// // // //             transition={{ duration: 0.8, delay: 0.4 }}
// // // //             className="relative"
// // // //           >
// // // //             {/* The Floating Card */}
// // // //             <div className="bg-white rounded-[3rem] p-10 md:p-14 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] border border-slate-50 relative z-10">
// // // //               <form className="space-y-8">
// // // //                 <div className="space-y-1">
// // // //                   <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Full Name</label>
// // // //                   <input 
// // // //                     type="text" 
// // // //                     placeholder="Enter your name"
// // // //                     className="w-full bg-slate-50/50 border-b-2 border-slate-100 focus:border-orange-500 px-1 py-4 outline-none transition-all font-semibold text-lg placeholder:text-slate-300 placeholder:font-normal"
// // // //                   />
// // // //                 </div>

// // // //                 <div className="space-y-1">
// // // //                   <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Email Address</label>
// // // //                   <input 
// // // //                     type="email" 
// // // //                     placeholder="example@admotion.in"
// // // //                     className="w-full bg-slate-50/50 border-b-2 border-slate-100 focus:border-orange-500 px-1 py-4 outline-none transition-all font-semibold text-lg placeholder:text-slate-300 placeholder:font-normal"
// // // //                   />
// // // //                 </div>

// // // //                 <div className="space-y-1">
// // // //                   <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Your Message</label>
// // // //                   <textarea 
// // // //                     rows="3"
// // // //                     placeholder="Brief your project details..."
// // // //                     className="w-full bg-slate-50/50 border-b-2 border-slate-100 focus:border-orange-500 px-1 py-4 outline-none transition-all font-semibold text-lg resize-none placeholder:text-slate-300 placeholder:font-normal"
// // // //                   ></textarea>
// // // //                 </div>

// // // //                 <button className="w-full bg-slate-900 text-white group flex items-center justify-between pl-8 pr-4 py-5 rounded-2xl font-bold text-lg hover:bg-orange-500 transition-all duration-500 shadow-2xl shadow-slate-300 overflow-hidden relative">
// // // //                   <span className="relative z-10">Start the Conversation</span>
// // // //                   <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-white group-hover:text-orange-500 transition-all duration-500">
// // // //                     <ArrowRight size={20} />
// // // //                   </div>
// // // //                 </button>
// // // //               </form>
// // // //             </div>

// // // //             {/* Decorative Element Behind Form */}
// // // //             <div className="absolute -bottom-6 -right-6 w-full h-full bg-orange-50 rounded-[3.5rem] -z-10 border border-orange-100/50" />
// // // //           </motion.div>

// // // //         </div>

// // // //         {/* Footer Reach Section */}
// // // //         <div className="mt-32 flex flex-col md:flex-row items-center justify-between border-t border-slate-100 pt-12 gap-8">
// // // //             <div className="flex items-center gap-10">
// // // //                 <div className="flex flex-col">
// // // //                     <span className="text-3xl font-black text-slate-900">100%</span>
// // // //                     <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Response Rate</span>
// // // //                 </div>
// // // //                 <div className="h-10 w-[1px] bg-slate-100 hidden md:block" />
// // // //                 <div className="flex flex-col">
// // // //                     <span className="text-3xl font-black text-slate-900">24hr</span>
// // // //                     <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Fast Turnaround</span>
// // // //                 </div>
// // // //             </div>

// // // //             <div className="flex gap-6">
// // // //                 {[FaLinkedin, FaInstagram, Globe].map((Icon, i) => (
// // // //                     <a key={i} href="#" className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-orange-500 hover:bg-white hover:shadow-lg transition-all duration-300">
// // // //                         <Icon size={20} />
// // // //                     </a>
// // // //                 ))}
// // // //             </div>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default ContactPage;

// import React from 'react';
// import { Mail, Phone, MapPin, Send, ChevronDown, MessageCircle } from 'lucide-react';
// import {FaInstagram, FaYoutube, FaFacebookF, FaTwitter} from  'react-icons/fa';
// const ContactPage = () => {
//   const services = [
//     "General Inquiry",
//     "Eco Solvent Vinyl",
//     "Flex & Banner",
//     "LED Glow Sign Board",
//     "ACP Panel",
//     "In-Shop Branding",
//     "Mobile & LED Van Advertising",
//     "Pamphlets",
//     "E-Rickshaw Advertising",
//     "Digital Marketing",
//     "SEO Services",
//     "Web Development"
//   ];

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] pt-32 pb-20 font-sans">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
//         <div className="flex flex-col lg:flex-row gap-16 items-start">
          
//           {/* LEFT SIDE: Info Section (Based on Image Layout) */}
//           <div className="lg:w-1/2 space-y-10">
//             <div className="space-y-6">
//               <h1 className="text-6xl md:text-7xl font-serif text-slate-900 leading-tight">
//                 Let’s Start Your <br />
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700]">
//                   Business Journey
//                  </span>
//               </h1>
//               <p className="text-gray-500 text-xl font-medium max-w-md">
//                 Expert advertising and branding solutions tailored for your growth. 
//              <span className="text-slate-900 font-bold"> Reach out to us for premium outdoor media and digital services.</span>
//               </p>
//             </div>

//             {/* Contact Details Grid */}
//             <div className="grid sm:grid-cols-2 gap-8">
//               <div className="space-y-1">
//                 <p className="text-[10px] font-black text-orange-500 uppercase tracking-widest flex items-center gap-2">
//                   <Phone size={14} /> Consultation
//                 </p>
//                 <p className="text-xl font-bold text-slate-900">+91 8920285872</p>
//               </div>
//               <div className="space-y-1">
//                 <p className="text-[10px] font-black text-orange-500 uppercase tracking-widest flex items-center gap-2">
//                   <Mail size={14} /> Email
//                 </p>
//                 <p className="text-xl font-bold text-slate-900 break-words">hello@admotion.in</p>
//               </div>
//               <div className="sm:col-span-2 space-y-1">
//                 <p className="text-[10px] font-black text-orange-500 uppercase tracking-widest flex items-center gap-2">
//                   <MapPin size={14} /> Office Location
//                 </p>
//                 <p className="text-xl font-bold text-slate-900 leading-snug">
//                   Lucknow, Uttar Pradesh, India - 226001
//                 </p>
//               </div>
//             </div>

//             {/* Social Buttons */}
//             <div className="flex gap-4">
//               <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-gray-50 transition-all shadow-sm">
//                 <FaInstagram size={18} className="text-pink-600" /> Instagram
//               </button>
//               <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-gray-50 transition-all shadow-sm">
//                 <FaYoutube size={18} className="text-red-600" /> Youtube
//               </button>
//               <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-gray-50 transition-all shadow-sm">
//                 <FaFacebookF size={18} className="text-pink-600" /> Facebook
//               </button>
//               <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-gray-50 transition-all shadow-sm">
//                 <FaTwitter size={18} className="text-red-600" /> Twitter
//               </button>
//             </div>

//             {/* Map Placeholder (Simulating the Image) */}
//             <div className="w-full h-48 bg-gray-200 rounded-3xl overflow-hidden relative border-4 border-white shadow-lg">
//                <img 
//                 src="https://maps.googleapis.com/maps/api/staticmap?center=Lucknow&zoom=13&size=600x300&sensor=false" 
//                 alt="Map" 
//                 className="w-full h-full object-cover grayscale opacity-70"
//                />
//                <div className="absolute inset-0 flex items-center justify-center">
//                  <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-full text-xs font-bold shadow-xl border border-gray-100">
//                     Open in Maps ↗
//                  </div>
//                </div>
//             </div>
//           </div>

//           {/* RIGHT SIDE: Floating Form (Based on Image Layout) */}
//           <div className="lg:w-1/2 w-full">
//             <div className="bg-white rounded-[3rem] p-10 md:p-14 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-50 relative">
//               {/* Decorative Glow */}
//               <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-100 rounded-full blur-[80px] opacity-50"></div>
              
//               <div className="relative z-10">
//                 <h3 className="text-4xl font-serif text-slate-900 mb-2">Send a Message</h3>
//                 <p className="text-gray-400 font-medium mb-10">Quick response via WhatsApp.</p>

//                 <form className="space-y-8">
//                   <div className="group">
//                     <label className="text-[10px] font-black text-orange-600 uppercase tracking-[0.2em] mb-2 block">Name</label>
//                     <input 
//                       type="text" 
//                       placeholder="Full Name"
//                       className="w-full border-b-2 border-gray-100 py-3 outline-none focus:border-[#0083B0] transition-colors bg-transparent text-lg font-medium"
//                     />
//                   </div>

//                   <div className="group">
//                     <label className="text-[10px] font-black text-orange-600 uppercase tracking-[0.2em] mb-2 block">Email</label>
//                     <input 
//                       type="email" 
//                       placeholder="email@example.com"
//                       className="w-full border-b-2 border-gray-100 py-3 outline-none focus:border-[#0083B0] transition-colors bg-transparent text-lg font-medium"
//                     />
//                   </div>

//                   <div className="group">
//                     <label className="text-[10px] font-black text-orange-600 uppercase tracking-[0.2em] mb-2 block">Service Category</label>
//                     <div className="relative">
//                       <select className="w-full border-b-2 border-gray-100 py-3 outline-none focus:border-[#0083B0] transition-colors bg-transparent text-lg font-medium appearance-none cursor-pointer">
//                         {services.map((s, i) => <option key={i}>{s}</option>)}
//                       </select>
//                       <ChevronDown className="absolute right-0 top-4 text-gray-400" size={20} />
//                     </div>
//                   </div>

//                   <div className="group">
//                     <label className="text-[10px] font-black text-orange-600 uppercase tracking-[0.2em] mb-2 block">Message</label>
//                     <textarea 
//                       rows="2"
//                       placeholder="Briefly describe your requirements..."
//                       className="w-full border-b-2 border-gray-100 py-3 outline-none focus:border-[#0083B0] transition-colors bg-transparent text-lg font-medium resize-none"
//                     />
//                   </div>

//                   <button className="w-full mt-8 bg-[#006B3E] hover:bg-[#005a34] text-white py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02] shadow-xl shadow-green-900/10">
//                     <MessageCircle size={20} /> Book on WhatsApp
//                   </button>
//                 </form>
//               </div>
//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default ContactPage;

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageCircle, ChevronDown } from 'lucide-react';
import {FaInstagram, FaLinkedin, FaTwitter, FaYoutube, FaFacebookF} from  'react-icons/fa';

const ContactPage = () => {
  
  const services = [
    "General Inquiry",
    "Eco Solvent Vinyl",
    "Flex & Banner",
    "LED Glow Sign Board",
    "ACP Panel",
    "In-Shop Branding",
    "Mobile & LED Van Advertising",
    "Pamphlets",
    "E-Rickshaw Advertising",
    "Digital Marketing",
    "SEO Services",
    "Web Development"
  ];
const [formData, setFormData] = useState({
  name: "",
  contact: "",
  email: "",
  service: "",
  message: ""
});
  return (
    <div className="min-h-screen bg-[#FDFDFD] pt-32 pb-20 font-sans text-slate-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Left Side: Contact Information */}
          <div className="lg:w-1/2 space-y-12">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Let’s Start Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700]">
                  Business Journey
                </span>
              </h1>
              <p className="text-gray-500 text-lg mt-6 leading-relaxed">
                Expert advertising and branding solutions tailored for your growth. 
                Reach out to us for premium outdoor media and digital services.
              </p>
            </div>

            {/* Info Segments */}
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-50 rounded-xl text-[#0083B0]">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-base text-gray-400 mb-1">Consultation Number</p>
                  <p className="text-xl font-semibold"> +91 94797 27294</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-orange-50 rounded-xl text-orange-500">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-base text-gray-400 mb-1">Email Address</p>
                  <p className="text-xl font-semibold">admotion2024@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-slate-100 rounded-xl text-slate-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-base text-gray-400 mb-1">Office Location</p>
                  <p className="text-xl font-semibold leading-snug">
                    1/324, Vinamra Khand, Gomti Nagar, Lucknow  Uttar Pradesh,  India - 226010
                  </p>
                </div>
              </div>
            </div>

            {/* Social Icons (Logo Only) */}
            <div className="flex items-center gap-6 pt-4">
              <a href="#" className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-md hover:shadow-lg hover:-translate-y-1 transition-all text-blue-600">
                <FaFacebookF size={24} />
              </a>
              <a href="https://www.instagram.com/admotion_2024?igsh=MW5uZnlkZmF5b2JrZg==" className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-md hover:shadow-lg hover:-translate-y-1 transition-all text-pink-600">
                <FaInstagram size={24} />
              </a>
              <a href="#" className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-md hover:shadow-lg hover:-translate-y-1 transition-all text-blue-400">
                <FaTwitter size={24} />
              </a>
              <a href="#" className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-md hover:shadow-lg hover:-translate-y-1 transition-all text-red-600">
                <FaYoutube size={24} />
              </a>
            </div>
            
            {/* Map Placeholder (Simulating the Image) */}
           <div className="w-full h-48 rounded-3xl overflow-hidden relative border-4 border-white shadow-lg">
            <iframe
              src="https://www.google.com/maps?q=1/324,Vinamra%20Khand,Gomti%20Nagar,Lucknow,226010&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale opacity-80"
            ></iframe>

            {/* Overlay Button */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <a
                href="https://www.google.com/maps?q=1/324,Vinamra%20Khand,Gomti%20Nagar,Lucknow,226010"
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto bg-white/90 backdrop-blur px-4 py-2 rounded-full text-xs font-bold shadow-xl border border-gray-100 hover:scale-105 transition"
              >
                Open in Maps ↗
              </a>
            </div>
          </div>
                    
          </div>
          
          {/* Right Side: Form Card */}
          <div className="lg:w-1/2 w-full">
            <div className="bg-white rounded-[3rem] p-10 md:p-14 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-50 relative">
              {/* Decorative Glow */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-100 rounded-full blur-[80px] opacity-50"></div>
              
              <div className="relative z-10">
                <h3 className="text-4xl font-serif text-slate-900 mb-2">Send a Message</h3>
                <p className="text-gray-400 font-medium mb-10">Quick response via WhatsApp.</p>

                <form className="space-y-8">
                  <div className="group">
                    <label className=" text-orange-600  mb-2 block">Name</label>
                    <input 
                      type="text" 
                      placeholder="Full Name"
                       value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full border-b-2 border-gray-100 py-3 outline-none focus:border-[#0083B0] transition-colors bg-transparent text-lg font-medium"
                    />
                  </div>
                 <div className="group">
                    <label className="text-base font-medium text-orange-600 mb-2 block">
                      Contact Number
                    </label>

                    <div className="flex items-center border-b-2 border-gray-200 focus-within:border-[#0083B0] transition-colors">
                      
                      {/* Country Code */}
                      <span className="text-gray-500 text-lg pr-2 select-none">+91</span>

                      {/* Input */}
                      <input 
                        type="tel"
                        placeholder="Enter your number"
                        className="w-full py-3 outline-none bg-transparent text-lg font-medium placeholder:text-gray-400"
                        value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="group">
                    <label className="text-base font-medium  text-orange-600 mb-2 block">Email</label>
                    <input 
                      type="email" 
                      placeholder="email@example.com"
                       value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}

                      className="w-full border-b-2 border-gray-100 py-3 outline-none focus:border-[#0083B0] transition-colors bg-transparent text-lg font-medium"
                    />
                  </div>

                  <div className="group">
                    <div>
                  <label className="text-base font-medium  text-orange-600  mb-2 block">Service Category</label>
                    <div className="relative">
                      <select 
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full border-b-2 border-gray-100 py-3 px-5 outline-none focus:border-[#0083B0] text-gray-400 transition-colors bg-transparent text-lg font-medium appearance-none cursor-pointer">
                        {services.map((s, i) => <option key={i}>{s}</option>)}
                      </select>
                      <ChevronDown className="absolute right-0 top-4 text-gray-400" size={20} />
                    </div>
                  </div>
                  </div>


                  <div className="group">
                    <label className="text-base font-medium text-orange-600 mb-2 block">Message</label>
                    <textarea 
                      rows="2"
                      placeholder="Briefly describe your requirements..."
                       value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full border-b-2 border-gray-100 py-3 outline-none focus:border-[#0083B0] transition-colors bg-transparent text-lg font-medium resize-none"
                    />
                  </div>

                 <button
                  onClick={() => {
                    // ✅ Validation
                    if (!formData.phone || !formData.service) {
                      alert("Please fill all required fields");
                      return;
                    }

                    const phoneNumber = "+919479727294";

                    // ✅ Default + Dynamic Message
                    const text = `Hello, I want to inquire about your services.

                Name: ${formData.name}
                Phone: ${formData.phone}
                Email: ${formData.email}
                Service: ${formData.service}
                Message: ${formData.message}`;

                    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;

                    window.open(url, "_blank");
                  }}

                  className="w-full mt-8 bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700]  text-white py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02] shadow-xl shadow-green-900/10">
                    <MessageCircle size={20} /> Book on WhatsApp
                  </button>
                </form>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactPage;