

// // // import React, { useState, useEffect } from 'react';
// // // import { Menu, X, ArrowRight, Globe } from 'lucide-react';

// // // const Navbar = () => {
// // //   const [isOpen, setIsOpen] = useState(false);
// // //   const [scrolled, setScrolled] = useState(false);

// // //   useEffect(() => {
// // //     const handleScroll = () => setScrolled(window.scrollY > 20);
// // //     window.addEventListener('scroll', handleScroll);
// // //     return () => window.removeEventListener('scroll', handleScroll);
// // //   }, []);

// // //   return (
// // //     <>
// // //       {/* Side Branding - Desktop Only */}
// // //       <div className="fixed left-0 top-0 h-full w-28 border-r border-gray-100 hidden lg:flex items-center justify-center z-[110] bg-white/60 backdrop-blur-xl">
// // //         <h2 className="rotate-[-90deg] text-7xl font-black tracking-tighter text-slate-950/5 whitespace-nowrap uppercase">
// // //           Ad<span className="text-orange-500/10">Motion</span>
// // //         </h2>
// // //       </div>

// // //       <nav className={`fixed top-0 right-0 left-0 transition-all duration-500 z-[100] ${
// // //         // Desktop par 28 (width of sidebar) left margin rahega, mobile par 0
// // //         'lg:left-28 left-0' 
// // //       } ${
// // //         scrolled ? 'bg-white/90 backdrop-blur-xl py-2 border-b border-gray-100 shadow-sm' : 'bg-transparent py-4'
// // //       }`}>
// // //         <div className="max-w-screen-2xl mx-auto px-5 md:px-12 flex justify-between items-center">
          
// // //           {/* Logo Section - Adjusted Height for Mobile */}
// // //           <div className="flex items-center">
// // //             <img 
// // //               src="/logo.png" 
// // //               alt="AdMotion" 
// // //               className="h-12 md:h-20 w-auto object-contain transition-all" 
// // //             />
// // //           </div>

// // //           {/* Desktop Menu */}
// // //           <div className="hidden lg:flex items-center gap-10">
// // //             <div className="flex items-center gap-8">
// // //               {['About', 'Services', 'Why Us'].map((item) => (
// // //                 <a 
// // //                   key={item} 
// // //                   href={`#${item.toLowerCase()}`} 
// // //                   className="relative text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-slate-950 transition-colors group"
// // //                 >
// // //                   {item}
// // //                   <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 transition-all duration-500 group-hover:w-full"></span>
// // //                 </a>
// // //               ))}
// // //             </div>
            
// // //             <div className="h-6 w-[1px] bg-gray-200"></div>
            
// // //             <button className="flex items-center gap-3 bg-slate-950 text-white px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.2em] hover:bg-orange-600 hover:shadow-xl hover:shadow-orange-200 transition-all hover:scale-105 active:scale-95">
// // //               Get Started <ArrowRight size={14} className="text-orange-400" />
// // //             </button>
// // //           </div>

// // //           {/* Mobile Toggle Button */}
// // //           <button 
// // //             onClick={() => setIsOpen(true)} 
// // //             className="lg:hidden w-11 h-11 flex items-center justify-center rounded-full bg-slate-100 text-slate-950 active:scale-90 transition-transform"
// // //           >
// // //             <Menu size={20} />
// // //           </button>
// // //         </div>
// // //       </nav>

// // //       {/* --- MOBILE OVERLAY --- */}
// // //       <div className={`fixed inset-0 z-[200] bg-slate-950 transition-all duration-500 ease-in-out ${
// // //         isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none translate-y-10'
// // //       }`}>
// // //         {/* Close Button */}
// // //         <button 
// // //           onClick={() => setIsOpen(false)} 
// // //           className="absolute top-6 right-6 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white active:bg-orange-500 transition-all"
// // //         >
// // //           <X size={24} />
// // //         </button>

// // //         <div className="h-full flex flex-col justify-between px-8 py-20">
// // //           <div className="space-y-8">
// // //             <p className="text-orange-500 font-black uppercase tracking-[0.3em] text-[10px]">Navigation</p>
// // //             <div className="flex flex-col space-y-4">
// // //               {['About', 'Services', 'Why Us', 'Contact'].map((item, idx) => (
// // //                 <a 
// // //                   key={item} 
// // //                   href={`#${item.toLowerCase()}`}
// // //                   onClick={() => setIsOpen(false)}
// // //                   className="text-4xl font-black text-white uppercase tracking-tighter hover:text-orange-500 transition-colors flex items-center gap-4"
// // //                 >
// // //                   <span className="text-xs font-light text-white/20">0{idx + 1}</span>
// // //                   {item}
// // //                 </a>
// // //               ))}
// // //             </div>
// // //           </div>

// // //           <div className="space-y-6">
// // //             <div className="flex items-center gap-3 text-white/40">
// // //               <Globe size={18} />
// // //               <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Lucknow, India</span>
// // //             </div>
// // //             <button className="w-full bg-orange-500 py-5 rounded-2xl text-white font-black uppercase tracking-widest text-sm shadow-lg shadow-orange-500/20 active:scale-95 transition-transform">
// // //               Start a Project
// // //             </button>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </>
// // //   );
// // // };

// // // export default Navbar;

// // import React, { useState, useEffect } from 'react';
// // import { 
// //   Menu, X, ArrowRight, Globe, 
// //    Sparkles 
// // } from 'lucide-react';
// // import {FaInstagram, FaLinkedin, FaTwitter} from  'react-icons/fa';

// // const Navbar = () => {
// //   const [isOpen, setIsOpen] = useState(false);
// //   const [scrolled, setScrolled] = useState(false);

// //   useEffect(() => {
// //     const handleScroll = () => setScrolled(window.scrollY > 20);
// //     window.addEventListener('scroll', handleScroll);
// //     return () => window.removeEventListener('scroll', handleScroll);
// //   }, []);

// //   return (
// //     <>
// //       {/* Side Branding (Hidden on Mobile) */}
// //       <div className="fixed left-0 top-0 h-full w-28 border-r border-gray-100 hidden lg:flex items-center justify-center z-[110] bg-white/60 backdrop-blur-xl">
// //         <h2 className="rotate-[-90deg] text-7xl font-black tracking-tighter text-slate-950/5 whitespace-nowrap uppercase">
// //           Ad<span className="text-orange-500/10">Motion</span>
// //         </h2>
// //       </div>

// //       <nav className={`fixed top-0 right-0 left-0 lg:left-28 z-[100] transition-all duration-500 ${
// //         scrolled ? 'bg-white/90 backdrop-blur-xl py-3 border-b border-gray-100 shadow-sm' : 'bg-transparent py-6'
// //       }`}>
// //         <div className="max-w-screen-2xl mx-auto px-6 md:px-12 flex justify-between items-center">
          
// //           <div className="flex items-center">
// //             <img src="/logo.png" alt="AdMotion" className="h-12 md:h-16 w-auto object-contain" />
// //           </div>

// //           {/* Desktop Menu */}
// //           <div className="hidden md:flex items-center gap-12">
// //             <div className="flex items-center gap-8">
// //               {['About', 'Services', 'Why Us'].map((item) => (
// //                 <a 
// //                   key={item} 
// //                   href={`#${item.toLowerCase()}`} 
// //                   className="relative text-xs font-black uppercase tracking-[0.2em] text-slate-500 hover:text-slate-950 transition-colors group"
// //                 >
// //                   {item}
// //                   <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 transition-all duration-500 group-hover:w-full"></span>
// //                 </a>
// //               ))}
// //             </div>
// //             <div className="h-8 w-[1px] bg-gray-200 mx-2"></div>
// //             <button className="flex items-center gap-3 bg-slate-950 text-white px-8 py-3 rounded-full text-xs font-black uppercase tracking-[0.2em] hover:bg-orange-600 transition-all">
// //               Get Started <ArrowRight size={14} className="text-orange-400" />
// //             </button>
// //           </div>

// //           {/* Mobile Toggle Button (Responsive & Stylized) */}
// //           <button 
// //             onClick={() => setIsOpen(true)} 
// //             className="md:hidden w-14 h-14 flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-white shadow-xl shadow-slate-200 border border-slate-100 text-slate-950 active:scale-90 transition-all"
// //           >
// //             <div className="w-6 h-0.5 bg-slate-950 rounded-full"></div>
// //             <div className="w-4 h-0.5 bg-orange-500 self-end mr-4 rounded-full"></div>
// //             <div className="w-6 h-0.5 bg-slate-950 rounded-full"></div>
// //           </button>
// //         </div>
// //       </nav>

// //       {/* --- MASTERPIECE MOBILE OVERLAY (WHITE THEME) --- */}
// //       <div className={`fixed inset-0 z-[200] bg-white transition-all duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] ${
// //         isOpen ? 'translate-x-0' : 'translate-x-full'
// //       }`}>
        
// //         {/* Background Decorative Blur */}
// //         <div className="absolute top-[-10%] right-[-10%] w-[80%] h-[50%] bg-orange-50 blur-[120px] rounded-full -z-10"></div>

// //         {/* Header inside Overlay */}
// //         <div className="flex justify-between items-center px-8 py-8">
// //           <img src="/logo.png" alt="Logo" className="h-10 opacity-50" />
// //           <button 
// //             onClick={() => setIsOpen(false)} 
// //             className="w-14 h-14 bg-slate-50 rounded-full flex items-center justify-center text-slate-950 hover:bg-orange-500 hover:text-white transition-all"
// //           >
// //             <X size={28} />
// //           </button>
// //         </div>

// //         <div className="h-full flex flex-col justify-between px-8 pt-10 pb-20">
// //           <div className="space-y-2">
// //             <p className="text-orange-500 font-bold uppercase tracking-[0.4em] text-[10px] mb-8 flex items-center gap-2">
// //               <Sparkles size={14} /> Navigate Experience
// //             </p>
// //             <div className="flex flex-col space-y-4">
// //               {['About', 'Services', 'Portfolio', 'Contact'].map((item, idx) => (
// //                 <a 
// //                   key={item} 
// //                   href={`#${item.toLowerCase()}`}
// //                   onClick={() => setIsOpen(false)}
// //                   className="text-6xl font-black text-slate-950 uppercase tracking-tighter hover:text-orange-500 transition-all duration-300 flex flex-col"
// //                 >
// //                   <span className="text-xs font-medium text-slate-300 tracking-normal mb-[-5px]">0{idx + 1}</span>
// //                   {item}
// //                 </a>
// //               ))}
// //             </div>
// //           </div>

// //           {/* Bottom Branding & Socials */}
// //           <div className="space-y-8">
// //             <div className="flex items-center gap-6">
// //               <a href="#" className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:text-orange-500 transition-colors"><FaInstagram size={20} /></a>
// //               <a href="#" className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:text-orange-500 transition-colors"><FaLinkedin size={20} /></a>
// //               <a href="#" className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:text-orange-500 transition-colors"><FaTwitter size={20} /></a>
// //             </div>

// //             <div className="flex flex-col space-y-4">
// //               <div className="flex items-center gap-3 text-slate-400">
// //                 <Globe size={18} className="text-orange-500" />
// //                 <span className="text-xs font-bold uppercase tracking-widest">Lucknow, Uttar Pradesh</span>
// //               </div>
// //               <button className="w-full bg-orange-500 hover:bg-slate-950 py-6 rounded-[2rem] text-white font-black uppercase tracking-widest text-sm shadow-2xl shadow-orange-200 transition-all">
// //                 Let's Build Something Royal
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </>
// //   );
// // };

// // export default Navbar;



// import React, { useState, useEffect } from 'react';
// import { 
//   Menu, X, ArrowRight, Globe, 
//   Smartphone, MessageSquare
// } from 'lucide-react';
// import {FaInstagram, FaLinkedin, } from  'react-icons/fa';
// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 20);
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   // Menu items array for easy maintenance
//   const menuItems = [
//     { name: 'About', href: 'about' },
//     { name: 'Services', href: 'services' },
//     { name: 'Why Us', href: 'whychooseus' },
//     { name: 'Our Clients', href: 'clients' },
//     { name: 'Contact', href: 'contact' }
//   ];

//   return (
//     <>
//       {/* 1. Desktop Side Branding - Hidden on all mobile/tablets (lg:flex only) */}
//       <div className="fixed left-0 top-0 h-full w-24 border-r border-gray-100 hidden lg:flex items-center justify-center z-[110] bg-white/60 backdrop-blur-xl">
//         <h2 className="rotate-[-90deg] text-6xl font-black tracking-tighter text-slate-900/5 whitespace-nowrap uppercase select-none">
//           Ad<span className="text-orange-500/10">Motion</span>
//         </h2>
//       </div>

//       {/* 2. Main Navigation Bar */}
//       <nav className={`fixed top-0 right-0 left-0 lg:left-24 z-[100] transition-all duration-500 ${
//         scrolled ? 'bg-white/90 backdrop-blur-md py-3 border-b border-gray-100 shadow-sm' : 'bg-transparent py-5'
//       }`}>
//         <div className="max-w-7xl mx-auto px-5 md:px-10 flex justify-between items-center">
          
//           {/* Logo - Responsive height */}
//           <div  to="/" className="flex items-center">
//             <img src="/logo.png" alt="AdMotion" className="h-14 md:h-18 w-auto object-contain" />
//           </div>

//           {/* Desktop Menu - Hidden on mobile/tablet */}
//           <div className="hidden lg:flex items-center gap-10">
//             <div className="flex items-center gap-8">
//               {menuItems.slice(0,4).map((item) => (
//                 <a 
//                   key={item.name} 
//                   href={item.href} 
//                   className="relative text-[16px] font-bold uppercase tracking-[0.2em] text-slate-500 hover:text-orange-500 transition-colors group"
//                 >
//                   {item.name}
//                   <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
//                 </a>
//               ))}
//             </div>
//             <button className="flex items-center gap-2 bg-slate-950 text-white px-6 py-2.5 rounded-full text-[16px] font-bold uppercase tracking-[0.15em] hover:bg-orange-500 transition-all shadow-lg shadow-slate-200">
//               Get Started <ArrowRight size={12} />
//             </button>
//           </div>

//           {/* Mobile Toggle Button - Different Icon Style */}
//           <button 
//             onClick={() => setIsOpen(true)} 
//             className="lg:hidden w-12 h-12 flex flex-col items-center justify-center gap-1.5 rounded-xl bg-slate-50 text-slate-950 border border-slate-100"
//           >
//             <span className="w-6 h-0.5 bg-slate-900"></span>
//             <span className="w-6 h-0.5 bg-orange-500"></span>
//             <span className="w-4 h-0.5 bg-slate-900 self-end mr-3"></span>
//           </button>
//         </div>
//       </nav>

//       {/* 3. Mobile Overlay - Clean White & text-lg */}
//       <div className={`fixed inset-0 z-[200] bg-white transition-transform duration-500 ease-in-out ${
//         isOpen ? 'translate-x-0' : 'translate-x-full'
//       }`}>
        
//         {/* Mobile Header */}
//         <div className="flex justify-between items-center px-6 py-6 border-b border-slate-50">
//           <span className="text-xs font-black uppercase tracking-widest text-slate-400">Navigation</span>
//           <button 
//             onClick={() => setIsOpen(false)} 
//             className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-900"
//           >
//             <X size={24} />
//           </button>
//         </div>

//         {/* Mobile Links - text-lg size as requested */}
//         <div className="flex flex-col p-8 space-y-6">
//           {menuItems.map((item) => (
//             <a 
//               key={item.name} 
//               href={item.href}
//               onClick={() => setIsOpen(false)}
//               className="text-lg font-bold text-slate-800 uppercase tracking-widest flex items-center justify-between group"
//             >
//               {item.name}
//               <ArrowRight size={18} className="text-orange-500 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all" />
//             </a>
//           ))}
//         </div>

//         {/* Bottom Info Section - Responsive Icons */}
//         <div className="absolute bottom-0 left-0 right-0 p-8 bg-slate-50 space-y-6">
//           <div className="grid grid-cols-2 gap-4">
//             <div className="flex items-center gap-3 text-slate-500">
//               <Smartphone size={18} className="text-orange-500" />
//               <span className="text-[10px] font-bold uppercase tracking-tighter text-slate-800">Call Us</span>
//             </div>
//             <div className="flex items-center gap-3 text-slate-500">
//               <MessageSquare size={18} className="text-orange-500" />
//               <span className="text-[10px] font-bold uppercase tracking-tighter text-slate-800">WhatsApp</span>
//             </div>
//           </div>

//           <div className="flex gap-6 pt-4 border-t border-slate-200/50">
//             <FaInstagram size={20} className="text-slate-400" />
//             <FaLinkedin size={20} className="text-slate-400" />
//             <Globe size={20} className="text-slate-400" />
//           </div>

//           <button className="w-full bg-slate-950 text-white py-4 rounded-xl font-bold uppercase tracking-widest text-xs">
//             Start A Project
//           </button>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Navbar;


import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // Added Router Link
import { 
  Menu, X, ArrowRight, Globe, 
  Smartphone, MessageSquare, Send
} from 'lucide-react';
import { FaInstagram, FaLinkedin } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // Mobile Menu State
  const [scrolled, setScrolled] = useState(false);
  const [showForm, setShowForm] = useState(false); // Popup Form State

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
const [formData, setFormData] = useState({
  name: "",
  phone: "",
  email: "",
  service: "",
  message: ""
});
const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData((prev) => ({
    ...prev,
    [name]: value
  }));
};
const handleSubmit = (e) => {
  e.preventDefault();

  // ✅ Validation
  if (!formData.name || !formData.phone || !formData.message) {
    alert("Please fill required fields");
    return;
  }

  const phoneNumber = "+919479727294";

  const message = `
New Inquiry 🚀

👤 Name: ${formData.name}
📞 Phone: ${formData.phone}
📧 Email: ${formData.email}
💼 Service: ${formData.service}

📝 Message:
${formData.message}
  `;

  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");

  // reset + close
  setShowForm(false);
  setFormData({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: ""
  });
};
  const menuItems = [
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Why Us', href: '/whychooseus' },
    { name: 'Our Clients', href: '/clients' },
    { name: 'Contact', href: '/contact' }
  ];

  return (
    <>
      {/* 1. Desktop Side Branding */}
      <div className="fixed left-0 top-0 h-full w-24 border-r border-gray-100 hidden lg:flex items-center justify-center z-[110] bg-white/60 backdrop-blur-xl">
        <h2 className="rotate-[-90deg] text-6xl font-black tracking-tighter text-slate-900/5 whitespace-nowrap uppercase select-none">
          Ad<span className="text-orange-500/10">Motion</span>
        </h2>
      </div>

      {/* 2. Main Navigation Bar */}
      <nav className={`fixed top-0 right-0 left-0 lg:left-24 z-[100] transition-all duration-500 ${
        scrolled ? 'bg-white/90 backdrop-blur-md py-3 border-b border-gray-100 shadow-sm' : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex justify-between items-center">
          
          <Link to="/" className="flex items-center">
            <img src="/logo.png" alt="AdMotion" className="h-14 md:h-18 w-auto object-contain" />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-10">
            <div className="flex items-center gap-8">
              {menuItems.slice(0, 4).map((item) => (
                <Link 
                  key={item.name} 
                  to={item.href} 
                  className="relative text-[16px] font-bold uppercase tracking-[0.2em] text-slate-500 hover:text-orange-500 transition-colors group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}
            </div>
            <button 
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 bg-slate-950 text-white px-6 py-2.5 rounded-full text-[14px] font-bold uppercase tracking-[0.15em] hover:bg-orange-500 transition-all shadow-lg shadow-slate-200"
            >
              Get Started <ArrowRight size={14} />
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            onClick={() => setIsOpen(true)} 
            className="lg:hidden w-12 h-12 flex flex-col items-center justify-center gap-1.5 rounded-xl bg-slate-50 text-slate-950 border border-slate-100"
          >
            <span className="w-6 h-0.5 bg-slate-900"></span>
            <span className="w-6 h-0.5 bg-orange-500"></span>
            <span className="w-4 h-0.5 bg-slate-900 self-end mr-3"></span>
          </button>
        </div>
      </nav>

      {/* 3. Mobile Overlay */}
      <div className={`fixed inset-0 z-[200] bg-white transition-transform duration-500 ease-in-out ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex justify-between items-center px-6 py-6 border-b border-slate-50">
          <span className="text-xs font-black uppercase tracking-widest text-slate-400">Navigation</span>
          <button onClick={() => setIsOpen(false)} className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-900"><X size={24} /></button>
        </div>

        <div className="flex flex-col p-8 space-y-6">
          {menuItems.map((item) => (
            <Link key={item.name} to={item.href} onClick={() => setIsOpen(false)} className="text-lg font-bold text-slate-800 uppercase tracking-widest flex items-center justify-between group">
              {item.name} <ArrowRight size={18} className="text-orange-500 opacity-0 group-hover:opacity-100 transition-all" />
            </Link>
          ))}
          <button 
            onClick={() => { setIsOpen(false); setShowForm(true); }}
            className="w-full bg-orange-500 text-white py-4 rounded-xl font-bold uppercase tracking-widest text-sm mt-4"
          >
            Get Started
          </button>
        </div>
        
      </div>

{/* --- 4. POPUP FORM (MODAL) --- */}
{showForm && (
  <div className="fixed inset-0 z-[300] flex items-center justify-center p-3 sm:p-6">
    
    {/* Backdrop */}
    <div
      className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
      onClick={() => setShowForm(false)}
    ></div>

    {/* Form Card */}
    <div className="
      relative bg-white w-full 
      max-w-lg sm:max-w-xl md:max-w-2xl
      rounded-2xl sm:rounded-[2.5rem] 
      shadow-2xl 
      animate-in fade-in zoom-in duration-300
      max-h-[92vh] flex flex-col overflow-hidden
    ">

      {/* Header */}
      <div className="bg-orange-500 px-5 py-5 sm:px-8 sm:py-8 text-white flex justify-between items-start">
        <div>
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold uppercase">
            Start Your Project
          </h3>
          <p className="text-orange-100 text-xs sm:text-sm mt-1">
            Fill the details and our team will contact you.
          </p>
        </div>

        <button
          onClick={() => setShowForm(false)}
          className="p-2 bg-white/20 hover:bg-white/40 rounded-full"
        >
          <X size={18} />
        </button>
      </div>

      {/* SCROLLABLE FORM AREA ✅ */}
      <div className="overflow-y-auto p-5 sm:p-8">
      <form className=" space-y-5" onSubmit={handleSubmit}>
        
        {/* Name + Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
              Full Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full px-4 sm:px-5 py-3 sm:py-4 bg-slate-50 border border-slate-100 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
              Phone Number *
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 XXXXX XXXXX"
              className="w-full px-4 sm:px-5 py-3 sm:py-4 bg-slate-50 border border-slate-100 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your@email.com"
            className="w-full px-4 sm:px-5 py-3 sm:py-4 bg-slate-50 border border-slate-100 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          />
        </div>

        {/* Service */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
            Select Service
          </label>
          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full px-4 sm:px-5 py-3 sm:py-4 bg-slate-50 border border-slate-100 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 text-slate-600"
          >
            <option value="">Choose a service</option>
            <option>Outdoor Advertising</option>
             <option>General Inquiry</option>
             <option>Eco Solvent Vinyl</option>
             <option>Flex & Banner</option>
             <option>LED Glow Sign Board</option>
             <option>ACP Panel</option>
             <option>In-Shop Branding</option>
            <option>Mobile & LED Van Advertising</option>
            <option>Pamphlets & Brochures</option>
            <option>E-Rickshaw Advertising</option>
            <option>Digital Marketing</option>
            <option>SEO Services</option>
            <option>Web Development</option>
          </select>
        </div>

        {/* Message */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
            Project Details *
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your project..."
            rows="3"
            className="w-full px-4 sm:px-5 py-3 sm:py-4 bg-slate-50 border border-slate-100 rounded-xl sm:rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 resize-none"
          />
        </div>

        {/* Button */}
        <button className="w-full bg-slate-950 text-white py-4 sm:py-5 rounded-xl sm:rounded-2xl font-bold uppercase flex items-center justify-center gap-3 hover:bg-orange-500 transition text-sm sm:text-base">
          Send Inquiry <Send size={18} />
        </button>
      </form>
      </div>
    </div>
  </div>
)}
    </>
  );
};

export default Navbar;