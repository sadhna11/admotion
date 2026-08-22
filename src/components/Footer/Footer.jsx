// import React from 'react';
// import {   Mail, Phone, MapPin } from 'lucide-react';
// import { FaFacebook, FaYoutube,  FaTwitter, FaInstagram,  } from "react-icons/fa";
// const Footer = () => {
//   return (
//     <footer className="relative bg-white pt-20 pb-10 border-t border-gray-100 overflow-hidden">
//       {/* Decorative Gradient Line */}
//       <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700]"></div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
//           {/* Company Info */}
//           <div className="space-y-6">
//             <img src="/logo.png" alt="AdMotion Logo" className="h-12 w-auto" />
//             <p className="text-gray-500 leading-relaxed">
//               Empowering brands with cutting-edge digital marketing strategies that drive real growth and measurable results.
//             </p>
//             <div className="flex space-x-4">
//               <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-[#0083B0] hover:text-white transition-all"><FaFacebook size={18} /></a>
//               <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-[#E91E63] hover:text-white transition-all"><FaInstagram size={18} /></a>
//               <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-[#0083B0] hover:text-white transition-all"><FaTwitter size={18} /></a>
//               <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-[#FFD700] hover:text-white transition-all"><FaYoutube size={18} /></a>
//             </div>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h4 className="text-lg font-bold text-gray-900 mb-6">Quick Links</h4>
//             <ul className="space-y-4">
//               <li><a href="#" className="text-gray-500 hover:text-[#0083B0] transition-colors">Digital Marketing</a></li>
//               <li><a href="#" className="text-gray-500 hover:text-[#0083B0] transition-colors">Social Media Ads</a></li>
//               <li><a href="#" className="text-gray-500 hover:text-[#0083B0] transition-colors">SEO Optimization</a></li>
//               <li><a href="#" className="text-gray-500 hover:text-[#0083B0] transition-colors">Content Strategy</a></li>
//             </ul>
//           </div>

//           {/* Contact Info */}
//           <div>
//             <h4 className="text-lg font-bold text-gray-900 mb-6">Contact Us</h4>
//             <ul className="space-y-4">
//               <li className="flex items-start gap-3 text-gray-500">
//                 <MapPin size={20} className="text-[#E91E63] shrink-0" />
//                 <span>Lucknow, Uttar Pradesh, India</span>
//               </li>
//               <li className="flex items-center gap-3 text-gray-500">
//                 <Phone size={20} className="text-[#0083B0] shrink-0" />
//                 <span>+91 12345 67890</span>
//               </li>
//               <li className="flex items-center gap-3 text-gray-500">
//                 <Mail size={20} className="text-[#FFD700] shrink-0" />
//                 <span>hello@admotion.in</span>
//               </li>
//             </ul>
//           </div>

//           {/* Newsletter */}
//           <div>
//             <h4 className="text-lg font-bold text-gray-900 mb-6">Stay Updated</h4>
//             <p className="text-gray-500 mb-4 text-sm">Subscribe for the latest marketing tips.</p>
//             <div className="relative">
//               <input 
//                 type="email" 
//                 placeholder="Your email" 
//                 className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 outline-none focus:border-[#0083B0] transition-all"
//               />
//               <button className="absolute right-2 top-2 bottom-2 bg-[#0083B0] text-white px-4 rounded-lg font-bold text-sm">
//                 Join
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Bottom Bar */}
//         <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
//           <p>© 2026 AdMotion. All rights reserved.</p>
//           <div className="flex gap-6">
//             <a href="#" className="hover:text-gray-600 transition-colors">Privacy Policy</a>
//             <a href="#" className="hover:text-gray-600 transition-colors">Terms of Service</a>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;


import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaFacebook, FaYoutube, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative bg-white pt-20 pb-10 border-t border-gray-100 overflow-hidden">
      
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 👉 grid changed to 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
          
          {/* Company Info */}
          <div className="space-y-6">
            <img src="/logo.png" alt="AdMotion Logo" className="h-12 w-auto" />
            <p className="text-gray-500 leading-relaxed">
              Empowering brands with cutting-edge digital marketing strategies that drive real growth and measurable results.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-[#0083B0] hover:text-white transition-all"><FaFacebook size={18} /></a>
              <a href="https://www.instagram.com/admotion_2024?igsh=MW5uZnlkZmF5b2JrZg==" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-[#E91E63] hover:text-white transition-all"><FaInstagram size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-[#0083B0] hover:text-white transition-all"><FaTwitter size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-[#FFD700] hover:text-white transition-all"><FaYoutube size={18} /></a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-500">
                <MapPin size={20} className="text-[#E91E63]" />
                <span>Lucknow, Uttar Pradesh, India</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500">
                <Phone size={20} className="text-[#0083B0]" />
                <span>+91 94797 27294</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500">
                <Mail size={20} className="text-[#FFD700]" />
                <span>admotion2024@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-6">Stay Updated</h4>
            <p className="text-gray-500 mb-4 text-sm">Subscribe for the latest marketing tips.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Your email" 
                className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 outline-none focus:border-[#0083B0]"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-[#0083B0] text-white px-4 rounded-lg font-bold text-sm">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          
          <p>© 2026 AdMotion. All rights reserved.</p>

          {/* 👉 Right Side Credit Added */}
          <div className="flex items-center gap-2">
            <span>Designed and Developed by</span>
            <a 
              href="https://dizilightindia.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-semibold text-[#0083B0] hover:underline"
            >
              Dizilight India Private Limited
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;