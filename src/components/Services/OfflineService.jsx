
// import React from "react";
// import { motion } from "framer-motion";
// import { Megaphone, Monitor, Layers, Truck, FileText, Store, Zap,Cpu, Image as ImageIcon, ArrowRight } from "lucide-react";

// const services = [
//   {
//     title: "Eco Solvent Vinyl",
//     desc: "High-quality waterproof vinyl prints for glass, walls, and branding surfaces.",
//     icon: ImageIcon,
//     color: "from-[#0083B0] to-[#00b4db]", // AdMotion Blue
//   },
//   {
//     title: "Flex & Banner",
//     desc: "Large format prints for outdoor promotions, hoardings, and events.",
//     icon: Megaphone,
//     color: "from-[#E91E63] to-[#ff4081]", // AdMotion Pink
//   },
//   {
//     title: "LED Glow Sign Board",
//     desc: "Illuminated signage that enhances visibility and attracts customers day & night.",
//     icon: Monitor,
//     color: "from-[#FFD700] to-[#ffecb3]", // AdMotion Yellow
//   },
//   {
//     title: "ACP Panel",
//     desc: "Premium aluminum composite panels for modern and durable storefront branding.",
//     icon: Layers,
//      color: "from-[#0083B0] to-blue-400",
//   },
//   {
//     title: "In-Shop Branding",
//     desc: "Creative indoor branding like standees, wall graphics, and product displays.",
//     icon: Store,
//     color: "from-[#E91E63] to-pink-400",
//   },
//   {
//     title: "Mobile & LED Van Advertising",
//     desc: "Moving advertisements that cover large areas for maximum brand exposure.",
//     icon: Truck,
//     color: "from-[#FFD700] to-yellow-500",
//   },
//   {
//     title: "Pamphlets",
//     desc: "Targeted flyer distribution to promote offers and reach local audiences.",
//     icon: FileText,
//      color: "from-[#0083B0] to-cyan-500",
//   },
//   {
//     title: "E-Rickshaw Advertising",
//     desc: "Cost-effective mobile branding across local streets and markets.",
//     icon: Cpu,
//      color: "from-[#E91E63] to-rose-500",
//   },
// ];

// const ServicesPage = () => {
//   return (
//     <div className="bg-[#FAFAFA] text-slate-900 min-h-screen py-20">
//       <section className="px-6 md:px-16">
//         <div className="max-w-7xl mx-auto">
//                   <section className="relative px-6 md:px-16 pt-24 pb-16 lg:pt-32">

//         <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#E91E63]/10 blur-[100px] rounded-full"></div>

//         <div className="relative z-10 text-center max-w-5xl mx-auto">
//           <motion.div
//             initial={{ opacity: 0, scale: 0.8 }}
//             animate={{ opacity: 1, scale: 1 }}
//             className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-100 shadow-sm text-xs font-bold uppercase tracking-widest text-gray-500 mb-6"
//           >
//             <Zap size={14} className="text-[#FFD700]" /> High Impact Offline Media
//           </motion.div>

//           <motion.h1
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.95] mb-8"
//           >
//             OFFLINE ADS <br />
//             <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700]">
//               THAT COMMAND ATTENTION
//             </span>
//           </motion.h1>

//           <motion.p
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.3 }}
//             className="text-gray-500 max-w-2xl mx-auto text-lg md:text-xl font-medium"
//           >
//             We take your brand from the screen to the streets with premium signage and high-visibility physical media.
//           </motion.p>
//         </div>
//       </section>

          
//           {/* Main Grid with "Focus-Follow" logic */}
//           {/* We use 'group/container' on the parent to dim all items when any item is hovered */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 group/container">
            
//             {services.map((service, index) => {
//               const Icon = service.icon;

//               return (
//                 <motion.div
//                   key={index}
//                   initial={{ opacity: 0, y: 20 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ duration: 0.4, delay: index * 0.05 }}
//                   className={`
//                     group relative cursor-pointer
//                     transition-all duration-500
//                     /* Logic: When parent is hovered, dim this card. UNLESS this card itself is hovered. */
//                     group-hover/container:opacity-40 group-hover/container:scale-[0.96] 
//                     hover:!opacity-100 hover:!scale-105 hover:z-20
//                   `}
//                 >
//                   <div className="bg-white rounded-[2.5rem] p-8 h-full border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
                    
//                     {/* Background Glow - Visible always but intensifies on hover */}
//                     <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${service.color} opacity-10 group-hover:opacity-20 blur-2xl transition-opacity duration-500`}></div>

//                     <div className="relative z-10 flex flex-col h-full">
                      
//                       {/* Icon Container - Always Gradient now */}
//                       <div className={`
//                         w-16 h-16 flex items-center justify-center rounded-2xl 
//                         bg-gradient-to-br ${service.color} 
//                         shadow-lg shadow-gray-200 
//                         transition-all duration-500 
//                         group-hover:scale-110 group-hover:shadow-xl
//                       `}>
//                         <Icon className="w-7 h-7 text-white" />
//                       </div>

//                       <h3 className="text-xl font-black mt-8 text-slate-900 group-hover:text-slate-950 transition-colors tracking-tight">
//                         {service.title}
//                       </h3>

//                       <p className="text-gray-500 mt-4 text-sm leading-relaxed font-medium flex-grow">
//                         {service.desc}
//                       </p>

//                       {/* Animated Arrow - Pops on highlight */}
//                       <div className="mt-8 flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-900 translate-x-[-10px] opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500">
//                         View Details <ArrowRight size={14} className="text-[#E91E63]" />
//                       </div>
//                     </div>

//                     {/* Bottom Border Accent */}
//                     <div className={`absolute bottom-0 left-0 h-1.5 w-0 group-hover:w-full bg-gradient-to-r ${service.color} transition-all duration-500`}></div>
//                   </div>
//                 </motion.div>
//               );
//             })}

//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default ServicesPage;


import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Megaphone, TrendingUp, Monitor, Layers, Truck, FileText, Store, Zap, Cpu, Image as ImageIcon, ArrowRight, X, CheckCircle2 } from "lucide-react";
import ServicesOnline from './ServicesOnline';
import { useContactFormContext } from '../../context/ContactFormContext';
const services = [
    {
      title: "Digital Marketing",
      desc: "Smart digital strategies to grow your brand visibility, leads, and online presence.",
      icon: TrendingUp,
      color: "from-[#FFD700] to-[#ffecb3]",
      
      details: [
          "Social media marketing & management",
          "Google Ads and paid campaigns",
          "SEO optimization for better ranking",
          "Lead generation & audience targeting",
          "Creative content & brand promotion"
      ],

      images: [
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
          "https://images.unsplash.com/photo-1557838923-2985c318be48",
          "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
          "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07",
          "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
      ]
  },
  {
    title: "Eco Solvent Vinyl",
    desc: "High-quality waterproof vinyl prints for glass, walls, and branding surfaces.",
    icon: ImageIcon,
    color: "from-[#0083B0] to-[#00b4db]",
    details: [
        "High-quality printed stickers used on glass, walls, or boards",
        "Waterproof & long-lasting",
        "Used for shop branding, window ads, and posters"
    ],
    
    images: [
      "https://images.openai.com/static-rsc-4/aqN9sfGmbFAB2K_lZsFJO7fIW4kxtsd_Iyc8JgMBXjBh9tOjcVpQIbK6hXGt-c1EiPOCaVoJNsfWAAxTIc1QX27M_8UU8_uX9nfWZ4NlYlGJwW-hLCzbFDMguXdS17aPv9PHR2QHHOwU8ScVGS0WQ9lpOOvTf69g9RARap3mSEbFGNGtmGymarum2eZNTbN0?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/eXZvdJMHO-b_eKWnxNZ6BR1R8nsu03oB_Z_SkGm1CnL5OY0jdjVvv9MGm2INUfqlyYGVYpo9-EHlaFPMhnWrKY9T1tTCkWa8dgmYY3nXGlBCKMsHJAoo3465wpAS-3Uzp0bpGC1TJzulKp9WMx-n71acUIZXPZWjRCHnW3UyaSm-lKNtbSz1UAKNJyqUvYJK?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/eMWow29oZ7ysdcpICqDy1y4lH-GSIzUj-EZK9ff80ieR7DaNw3uZ3eA-aJ-qHbcG3kAtidexR-Hms9piMmYjAw_r-oNclUPLfdPRqZ1HRAmWFoeuCqM09-zsh3lcTUVWcnhBVeMX4Ra0CzvI6iJJ5w8IWxjAjVkILA0-d1qq4Ny652e16CApUgPC9G2L84XK?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/goddd3ecRhuSOnioHrKmL-hgURUc8oFfIfqC9J8pKasA44ElyVF_HuQsf9wQz6NGosUsKh3_JdsqBd-vbssfHKLy3SjGUPq4IPhIbiL9UQ8UHMDqd-PaEARXUOmgzj9aHLeFMuSoQv5UzDhxITViNkumtilmgBJprkR-oAiTaCZEJR2xC8Ycii9khnDdPmQd?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/1QAbXfIqlkVpvPuvSKwc94VrgU0YtJvnoGHXdWhQOYvv9LBiW5n2hG7818eRM9v0P1oBwpZyY-B85tUDa-Xpo6dTdjsW5ey__j96tktrl9SsdgQHpZ29tiqeBHU2_pb0OEiKu5up36_ikt0atFPQP7Ps17fhLNBkCVSosxrViH36vMOZHb9pNsmySkDaiEnP?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/TS7Uzf4sqgRAZ0OzGzeKOASnFA19xclECgUeK5fJTZxDG_lOvdMr5dE6ePxzqPIfm_SAnsyaAISHV3hYdCjSyfUarvhm7VhJpVfCA87I7-lHEHy6LgqXyKFN9MI48Iomtk812C_Ed0vCoGOzCpIzqA9YAfdJdV_2jZ9QsSDRBDJOj6JkuJ_jVTXrtDH9fXuw?purpose=fullsize"
    ]
  },
  {
    title: "Flex & Banner",
    desc: "Large format prints for outdoor promotions, hoardings, and events.",
    icon: Megaphone,
    color: "from-[#E91E63] to-[#ff4081]",
        details: [
        "Large printed sheets for outdoor promotion",
        "Cheap and widely used",
        "Used for hoardings, events, shop boards"
    ],
        images: [
        "https://images.openai.com/static-rsc-4/bPLj9obPq6N9PylOODuHDWH7mxff3DN2mREOHm6gE1Upmmg7UN0nSErrtO5VgufNpbXdzVSGXuWrikKCGarsUKw6Fv8dtQz5lbOAw7adCyjNaWLllLA6I6YLgnnTnfBpCHhln6w5C9GKFhCulJ9gy-ONadSLmaayR-TAHz2kO2Ts7DJB2yBP_dUgj3gDnixp?purpose=fullsize",
        "https://images.openai.com/static-rsc-4/AnaBMvJBv2BMqA6-XCsans0mjdKvxmUok84DVuVUk6FXzIJTETfS5iLTPB925LSjzwoAI6r9NxtyCWA437a1QujIUpCZyPRLfpGnxPpH0LTHNbGy2BQLEVh5aAPlQMiE1ka3sLznDt6SCi-mUuHpGXD_XOvDfa8LdcKmqQlG1dQDxtGzmzMO_W2QXsoCviYi?purpose=fullsize",
        "https://images.openai.com/static-rsc-4/kp9NiQrAHO2Cq_dKylWWW7w3I0K1NcBewRa4cEUpSF64TFkW0HiYB3r1OJzNH6_V3HS_WPv4gR-XLPyfWQtB5hH-dwdXzg3265YnIBR_EfCZcHd2E8Df4Jy00BLKlRLve_ekLmoY9db3BQ8axqhuFf0bE4PlGLCSp5ideYNN0ZyCqiH2Bh09f4BEtER1GqJ_?purpose=fullsize",
        "https://images.openai.com/static-rsc-4/-ezfVyqjdPLwxfrdO1U4N-uS-MTh8nc6lw-MUc7JlGf760z9wdJ4TdjIFb-mHNP8GZbT7H7Dj3gUJezp1OeXN7kLoT1ImO3Q8RJmYZyC4kN3hp2Awe1hRnRHXk7129bIk_9gpZCtxAXL0FfIfRiRf6OhC00bf60BlhI9MivNGeNAdpkt3oNbDPdEvHm73bwX?purpose=fullsize",
        "https://images.openai.com/static-rsc-4/7p3Z42YXE8DV-5Ih8r7I-2ge7G9PKYAzrc2tFD0cnkY3WRsO_ilp1A8DJeDpwnm49i1TErNaep7N-DeTzKQlnexgS4-bk5LEKkHIurqu4JLhOC0WStfsfwc6kL1arPHWISDTQU0JJdU_IJ5t_lUHTN-VZw-obqNr-gIkf1kbWxFJFFUFA0mINKUvXxGVCmc-?purpose=fullsize",
    ]
    },
    {
        title: "LED Glow Sign Board",
        desc: "Illuminated signage that enhances visibility and attracts customers day & night.",
        icon: Monitor,
        color: "from-[#FFD700] to-[#ffecb3]", // AdMotion Yellow
            details: [
            "Lighted boards that glow at night",
            "Attracts more customers",
            "Used for shop names, brands, showrooms"
        ],
         images: [
      "https://images.openai.com/static-rsc-4/ineTYg9i90P04L-JIFmfpkq1_-6WwFNiWOud11H8qPTAjWdIulcDBy5wT8yb1vFzncXTztNPCmI6-qHwcdNWqR6GAk57EFv4cD7TfNk1mN0FJSNGppON38KhykRkOptlD4isqTECWkJAlA3wMk37ZOCfXMCkLxHro4WG4mFxVltzU2BsNa-myFGPqem7t1Ac?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/xp4scIsZzIVt-5mt1fYab8SN1zuWsv3YDSvG6J38mkgxgqyt310PdxHrp47Vmj68stQ5bI7GWDMA9cw6tfd8V0LdzDcqQCUw7W0lVGV0QkF9N0kJ4vVTPJpMg9P6t_Iy4ovywl1Xm82mH-Swusc13xdIb_wkqISTsCu_pigmMaA35PHWx-GFOG4MCwRA5vWG?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/-6aMZx4waQ3Ly9V23mcFCU_72JIKW9GBHmw8ARdRSPkQaRqHso2hVV-38zCoaiMjgsdbDh8ll4cdafLE22fhvxGF3NCOt6Y9hyaSncO_5zD4efqdXGsSBcEap4lJdjmtG-Erk7Xa7v5mlFRVVuQP16Y0Q5Fwi4LJWQK1pWUMua3D-AtzusFrqkRDeZ5USNkr?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/23qm2aeBNySD3Oiob-ZKqMPFGDyYtgznC_WpKPwRum_J9Lx1gYelwWjAcVNespppsfsxKcT7n2fbPTk6f1RBzqFHkBjftFEtzS6Nvkdslw8Nha4jZUGuzGAvH4Hcx2EOrA7ATkAKR8h_qygsl23jmfQ4fp1ZSfiTdK9V3BxlIGAuRxk3g44FbNtyLzllp6B_?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/hRv5Vgfg8smU_4AkG_TSwFd3fCGRR4u0eiX83hd8ZhriMcZv4bx78y0snmI2I3HaorGjG4lJe86ED8CRNSN92-FQwFOTeT_TuVReARb93_p3pC0X16CA221aF2iqeZ8XLJh4H5WGen2qnsM70i0U1H9hNloUPqEty6QITkySECyArf5NXWSL5omnXg61VEn2?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/fXsY0wxUcJiEl5I1wUUSlLZBjqluME9O0aKxARh1czkENK-RkDas78kdpjc4RO1meR0Q-gyghfm0NArqvbzVeWH8ZzMUWh_SgjltbtE2Sic0U3u5frTq4n7tCwSLKBE5td7d-GqZKP8vF7bv-0ZWq81QsaqT5XcPQzN6Iare3-0Wv_2OToZnkEhouYEs--j0?purpose=fullsize",
    ]
    },
    {
        title: "ACP Panel",
        desc: "Premium aluminum composite panels for modern and durable storefront branding.",
        icon: Layers,
        color: "from-[#0083B0] to-blue-400",
            details: [
            "Strong and stylish panels for shop exterior",
            "Gives premium look",
            "Used for long-term branding & signboards"
        ],
         images: [
            "https://images.openai.com/static-rsc-4/WQuLvceuTwweD5NCpTFXJ-jU6GEhaKdHGkxUfzQ6GRw6qzQJP0AvwVTMImWkCspjRp3__BnlPJo0jdga_L9rRAygsNRI42xuFhu0U51NT0gwM7akDbyWIa2bg55koHRWLJ1xDxvpb3iQIBN5n8ioKmJUCevhOEJLpGmx_NSHiH2S0d6A513Ot-jJkQyjpYXc?purpose=fullsize",
            "https://images.openai.com/static-rsc-4/Uul767FqBMWUT1tnOi_QB4v4uXWZG3dIEoXjWAMwEo9nalP7kBj4FpJGoM0EvzEr9bqfBhG4NH5FBmP4s59BY3CG7S9Hm_aChnWD9py6S10vMqmyle1sk_HI6bPA_fD_ArI8V_3dDcU-SGnFu_iLwhKiHaHEeSgxDuPM22wmIZRIZjgsVyCl48sZ9nBrZHSD?purpose=fullsize",
            "https://images.openai.com/static-rsc-4/m5oP2qI81dFieF8Hh2w3SBPt_s36lKx-u_0M1bcaWg91g_BssAYQW-3V1MIEXaWpaWGimyTVOfEtvyXi4QwwpSDHJao4ciU0EZqTsU5toiv9Qu-p3rkpbLEf0z8hk_FoGug_SGdr4Z9nYod_MWTRcM3hFs9LfmFpzOOSEwnC63RHhUN1Zur40QwMFvke3dJm?purpose=fullsize",
            "https://images.openai.com/static-rsc-4/t_ypVGGW67zymxLoKYuF2tWaMtobeQX1v2Hw8MLrHeg77S5OkldYblbAUlAMbm643rHRDfUUtavYcJZPLm_JnqgdNbkVI4T06BtlXxzY3nKYOH6SnvW8bIWcD9KzASS5mHMaADVcHF4mV73ebL4PKRffxtRvRwJZCr0r52C7u0UDzKY5F3Q1-6EWcCGknb9G?purpose=fullsize",
            "https://images.openai.com/static-rsc-4/HZv7P8bGaFhW2AnMNVDrdZs1XmR1acYg8cmgUin-fILaLOvzqrAH3WDcP3sn98UwhSkEtEId1e4wEr9Eyqv_gLJ8ZkcCBTnv4HWqhZGtxuxqMoaXAc5nj_FczBCPymlb7M7URtRpGDNNjgPlRe6S0PHfGYdNOFCs0vKHzB4pX65fdz1Ff2eL6nkCThAQEEZQ?purpose=fullsize",
            "https://images.openai.com/static-rsc-4/UUW0WCoMPrwDBEfm53dmWLychAmcyKx-em9ZvLQEy1wBTyhH2gC9rUYFOOAyEEVrAaI3gfoJjUtgSuCnSXmA5FM8RaGhVEuJLAtF9mMe-zUUUDbojFHS6u6dF1bumg2Puz3CFcC8hxroMhRi6tX1zF6mcCmD3-M7MdmdH0934gEZVpgDYz39Mv3j16arURjX?purpose=fullsize",
      ]
    },
    {
        title: "In-Shop Branding",
        desc: "Creative indoor branding like standees, wall graphics, and product displays.",
        icon: Store,
        color: "from-[#E91E63] to-pink-400",
            details: [
            "Branding inside the shop",
            "Includes posters, standees, wall graphics",
            "Helps attract and guide customers inside"
        ],
         images: [
            "https://images.openai.com/static-rsc-4/qEzDF8CUtd1h7PADtdUG5r0OJ7QEFP_Q0dWJC4S6oWEJkHyTxrFOT32D3eD8F25R5VtfwyvgMXS0rjyIz6XdU4tJGp5uYJBujkh0ivjUa75ZlUzGZXmKfWKU333JludzbGuYi1KWxqabSH6KEh6kY4vSCRcDmq8Lrk52gtnG9kdL_qmdyO4nkMQb0Cp6PXl1?purpose=fullsize",
            "https://images.openai.com/static-rsc-4/PEY1KRCiat3zGsxwnu-XVacQ_BWtPvfcES-DSfl_f4SdZyyT6fxch70psF3JdWuuHdg4YHswfIJOe1rGk1a10-QtA80AgcNUimtcKYeNb7nJty5gOJllgCfJM91zfHQrYula5tapUD4rGb5LpLFKNbmhfkRfTQfv34E26oQkuhdnEEt4a4Pr5ZUMcbArqSEO?purpose=fullsize",
            "https://images.openai.com/static-rsc-4/0vLJ1LiCFgrdITe418tJCgfK8eOl76bbvKtQhVrJzVdc-HrwaYJG_pgvz_EmppUn6VQ2snns-EcNdNdMej75INpMTlpDUPAZ-QIqSCc2g16bAOItLw9cUBcGfvW2rzZ-MSvjdwlp5BXvLn1_yH-i96oWmy6RhFiIk5LhqgBhzrVPc9BrotkkRQhGmgocsKk6?purpose=fullsize",
            "https://images.openai.com/static-rsc-4/LpUFLGYjEsvWz9or-RQomValeGh7yYRM3YM13HiX9e7BenY0MPsPkA_f4yyZe-wzs5Wojd_FDZVocQpuaWEmzNtPXwhZQk3yMykU6yIZH6hfeGZLwQlZF2r8RwX9PyJG-mmztBizTccOiPhgK8_klDGni6eLFsUL6K5gbLq4CJQrMYFFMiVs7z8FpGdb7_2A?purpose=fullsize",
            "https://images.openai.com/static-rsc-4/dI99rOPnJStD4fdxGtPtEzgUb59sL3u16XrQxaOc-AbsPpjQd9KwhLgwxJNphzZyxc0Bse-AJ_ML0WUoJxRM2b0iixxIcp3xHfYUx_im7iy0vS52x7-wFlRM_mojz73FwU5e2c8ddRnUuRC7C7Y3YNC5nMrNbtNODiw87CekD9dTQc4K1-T6sqoQQPg36BYT?purpose=fullsize",
         ]
    },
    {
        title: "Mobile & LED Van Advertising",
        desc: "Moving advertisements that cover large areas for maximum brand exposure.",
        icon: Truck,
        color: "from-[#FFD700] to-yellow-500",
            details: [
            "Ads shown on moving vehicles",
            "Covers large areas in city",
            "Great for campaigns and promotions"
        ],
         images: [
        "https://images.openai.com/static-rsc-4/9FUkDua8W4kisIDpLQX8M_KBaunv6CiTuNCE8laaxQGGt7f-chuZ2xm37PnCG2mnaF03JarzFfqg-lFD_HzF1mpxwCxqk00flBShf6Tlz-RjPVInzJwEHVwPqd05L2kRcGEAM2U1zPQXFnma8Q5d-VEnMJTry1OKm7X8motwvw9cFS3wXVOMkkpmNf9jZn0Y?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/7SrLagafcAwAkXp5jYHIuyeZLoZa_KX5FdixixmgeFnh1HzQlw314-BV0Bj4YVAOusEbxklBsb3TvBUZpotNe9mUNyh6DQ6Y8WjKTkXIsyBY-yXd-8fPEDqhxNiEJ0aVMDePWUVffiMwxYmLC6M03Ht-59lcdu4WlkbwxtDb8g9rpBEWcEhNEeCZkm59D4pL?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/uYnRMq3KIrRfCUbf0rEyyEgUWkdB-VECbIInfIsnzBFdax_7g8furrkB72ueTTxXu7VFnVSF2uu9m51Bfo62YEe_7CQiYNZ6DHf5rij_BrUksezM4bHZFfeCCmtkD0a6cjgTuMH9C-3U-hZz7SdbcKVwAPMGaGf06PTPBDfoRhyJsA9PJB0iAPMrLDaQvnlA?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/vrx5WJFHiAh-MTrxFzHF_VTSZuSJKyCKeDCvXPDzUsuQl67ujp_qwhXbc3tcIeoiI9nj-oVXOEf375qvaEoI9pCUgA5Zv5d-zC1ErqVfl4p3gkC4xsLY6uZjw7PctLXO1YUWtdxAmLW04hIEZts-Myy6LL204uBg0aMe52wAbFhtHkw4lgcxJDLNqDMPCDjf?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/bC4FEsSjZTzV1NCRCo7GqDWSb1wvK087jRi5LQQimTHtGhWKE0gP4u6_9U7ASX-LUSYXfWfxmD1zcRzEIeWK2Ngn4W7faYKzFhXIBnaPmSZvi8mMybAhOb7Uy4ZPcmcGNsBMSF4pGw09pVL_e0k00T9haG3Ipgq_nODRe6xOU8uMkfySjX4jpb6Jin4bXNRB?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/6HM0G9m_NWVwlzdYCG7gxQ6mvVqwXhJpWu-fHSwEV5IJhKMW9H0ci5Wg-FtKJMBIE1T-4kBiPXnT4-1WkCWlioxwIrunjaPTuz6Xt54mRN0BQP0H7ppn56CvJtjnLkh9TjwAqYZaWfb9YdRLEfVkgdiuC8Ld8w6j4aphQC9l4ag21xrHqFqmZ5FhUeOqLI_o?purpose=fullsize",
      ]
    },
    {
        title: "Pamphlets",
        desc: "Targeted flyer distribution to promote offers and reach local audiences.",
        icon: FileText,
        color: "from-[#0083B0] to-cyan-500",
            details: [
            "Small printed flyers",
            "Distributed door-to-door or in public",
            "Good for local promotions and offers",
        ],
        images: [
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEMw4OljyAtlls9IIxv60iQEoPIY13-kwI8g&s",
        "data:image/jpeg;base64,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",
        "hhttps://images.openai.com/static-rsc-4/isXQEN_OAgG8zunLn2zAsQbZkDiA51tc7-KTMi3h6kspg9O0se6BKEaON1TQkQiHzeMGeUAgImQp-7M1pKm2tJdb_Lu9kc27zh9iHXdFY67YnQ08xycVfOBmG-k13VLRSU0j6jmRuk8pw_upn4s3VW5g_mL3aHlmlWskoHL_YJibq2llFOvZxYECSaa7QQKO?purpose=fullsize",
        "https://images.openai.com/static-rsc-4/1wO-C6JNJa-NBr88f5ksAs8xiK3hddHQrI2ouPyXiJhubNxr6fjS10T4mHj3G-l53_uJQI6rR99hBy9G6bvhZHieabCM-LfezShQDc-8C7rfIzSgHJjvoswD80LElCxpAiW2AX-Mi1WCHZh3ALcQEW6-MbR_VkYFpNoMHHVVPXDzEKZEN_8h0S6tRf8KquO2?purpose=fullsize",
        "https://images.openai.com/static-rsc-4/nWSts7mB6uhjoqfS2ndO-ghgE-exk1PwwBCOl9h6FrujMB0kTVj49zrGXc4EkZsQjARxlMLV8F7psVh4mICgNcfXcuhQh-jo7ApDp__XT1WxsV-GgnGlTfyyVwKmh8Wshin4Nn1Kc51hpoynaIpO8gMYmnYogqj7LO7DfnSva6emzurqHczQFAnq4U4qGnRV?purpose=fullsize",
        "https://images.openai.com/static-rsc-4/BFCIFBJylRyCRDR9riVyoAS6nNbNsL3tSNzIGieocgyaP49kX_g4TDYHOAMW8b1tL9Bkm1xU2ZcvFxP9QLALyVpW9yQzvRa6A6XlUNpnSFnb4CKUxz_E-rHqCy5Db-sFj9gJwAHdeI3IHqYx5RzrcvakHefecFvppwNwafXFBpq_bPtZ--DILxTc7bHqw05F?purpose=fullsize"
    ]
    },
    {
        title: "E-Rickshaw Advertising",
        desc: "Cost-effective mobile branding across local streets and markets.",
        icon: Cpu,
        color: "from-[#E91E63] to-rose-500",
            details: [
            "Ads placed on e-rickshaws",
            "Moves in local areas & markets",
            "Very effective for local brand visibility"
        ],

    images: [
      "https://images.openai.com/static-rsc-4/op5yK3vncQsd_hsJ6FbBAwXg2LCFbl04jHNkHc1wlyq-urSzsZ_ORsnoEvSUkmbXl3s_2kUfJKzKlAPpYG9xm5KkV80ZxJ0QS2qGeTdiz0QtovU3XumntghEqTplVP058CBL2buBgvLvX9Lva6jkqDRQk172rer7h8p8RUmwBDD_pFFThGx6zH5GN6Jmz0Vu?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/e47KL5IcJOGRMGv77cvuT7byfpjT7F9VMAeub830upjunezBbaHc5QDJ72h3sZdblwWPN_p6inuzU-Q5XQdlE2r5sQXHwcCyMhVSHykzT0j1uRFVWbBMUSuLzOKBUWPen49ZjPny-PRr7UYwxuq6MfMDnJbWZyOTv9cfGYWD02qHROYTHctwfReOenlbqbbU?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/6NpAn25O5lL1s54xVHWW7V-fEtXZdip0LsIpOK2CGvAzlGN9-JKGJrLhL2PNSOqDBJMr1ixQ_rqW-GfaDChtBynF75cTcKwNd8vQXtmkcjA4QiqqgideNg3gzQDMn4tlQt5qlCEfgTvbEB73kEiCX4kgVZbzfRATWcfU00JUw09IqK0dTZoH66Yc6oigrmZJ?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/ijrkKufn6UwKAPLP4935B_5nlwkVHBU3voiIfB4OQRUR8C_yQUqnBe3kfxTvTUqdAsE1NHrGW2o1ma43eLjT4f_KqdlDLAFF-xNPEu0MCFGCtIjkzrKOe1QWQSuNd0j3beHQeZ-aatI5Lum39kEMhoSgFZqMU7-_FMkBv2AwMqPUMR3qVoWevmlKpSPDWGhe?purpose=fullsize",
      "https://images.openai.com/static-rsc-4/f1b4CnWcJpqbvmNtfN4a2YRYwgdzV__xhZyrKb194ghS_dQ085HBWGcX6A02TgFXU9r1EOvGOxCO1vd87lqqV32vjmLfYV_k0V83lU5EfdrxsqaNbd79mScJ79mMsjtO_s7CxU-dLreWC1RPIWGtw8Ef_m4yyEfDdfNPa6EVMUgxD4zxv60uO8WJQmELKMGa?purpose=fullsize",
      "https://magnificencemedia.com/media/portfolio/image1.jpeg"
    ]
    },
    ];

const ServicesPage = () => {
  const [selectedService, setSelectedService] = useState(null);
  const { openForm } = useContactFormContext();

  const handleEnquiry = () => {
    const serviceName = selectedService?.title || '';
    setSelectedService(null);
    openForm(serviceName);
  };

  return (
    <>
    <div className="bg-[#FAFAFA] text-slate-900 min-h-screen py-6 sm:py-8 relative">
      <section className="px-4 sm:px-6 md:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto">
          {/* Hero Header */}
          <section className="relative pt-16 sm:pt-20 md:pt-24 pb-12 sm:pb-16 lg:pb-20 lg:pt-32 text-center mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white border border-gray-100 shadow-sm text-[10px] sm:text-xs font-bold uppercase tracking-widest text-gray-500 mb-4 sm:mb-6"
            >
              <Zap size={12} className="text-[#FFD700]" /> High Impact Offline Media
            </motion.div>
            <motion.h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-tight sm:leading-[0.95] mb-6 sm:mb-8">
              OFFLINE ADS <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0083B0] via-[#E91E63] to-[#FFD700]">
                THAT COMMAND ATTENTION
              </span>
            </motion.h1>
            <motion.p className="text-gray-500 text-sm sm:text-base md:text-lg lg:text-xl font-medium px-2">
              We take your brand from the screen to the streets with premium signage.
            </motion.p>
          </section>

          {/* Grid Container */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6 group/container">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  onClick={() => setSelectedService(service)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="group relative cursor-pointer transition-all duration-500 group-hover/container:opacity-40 hover:!opacity-100 hover:!scale-105 hover:z-20"
                >
                  <div className="bg-white rounded-2xl sm:rounded-[2.5rem] p-4 sm:p-5 md:p-6 lg:p-8 h-full border border-gray-100 shadow-sm hover:shadow-2xl relative overflow-hidden transition-all duration-500">
                    <div className={`absolute -top-10 -right-10 w-24 sm:w-28 md:w-32 h-24 sm:h-28 md:h-32 bg-gradient-to-br ${service.color} opacity-10 blur-2xl`}></div>
                    <div className="relative z-10 flex flex-col h-full">
                      <div className={`w-12 sm:w-14 md:w-16 h-12 sm:h-14 md:h-16 flex items-center justify-center rounded-lg sm:rounded-2xl bg-gradient-to-br ${service.color} shadow-lg text-white flex-shrink-0`}>
                        <Icon size={24} className="md:w-7 md:h-7" />
                      </div>
                      <h3 className="text-base sm:text-lg md:text-xl font-black mt-4 sm:mt-6 md:mt-8 tracking-tight">{service.title}</h3>
                      <p className="text-gray-500 mt-2 sm:mt-3 md:mt-4 text-xs sm:text-sm font-medium flex-grow leading-relaxed">{service.desc}</p>
                      <div className="mt-4 sm:mt-6 md:mt-8 flex items-center gap-2 text-[10px] sm:text-xs font-black uppercase tracking-widest text-slate-900 opacity-0 group-hover:opacity-100 transition-all duration-500">
                        View Details <ArrowRight size={12} className="text-[#E91E63] sm:w-4 md:w-4" />
                      </div>
                    </div>
                    <div className={`absolute bottom-0 left-0 h-1 sm:h-1.5 w-0 group-hover:w-full bg-gradient-to-r ${service.color} transition-all duration-500`}></div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- COLLAGE MODAL --- */}
<AnimatePresence>
  {selectedService && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[1000] flex items-center justify-center p-3 sm:p-6"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/90 backdrop-blur-lg"
        onClick={() => setSelectedService(null)}
      ></div>

      <motion.div
        initial={{ scale: 0.95, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 40 }}
        className="
          relative w-full max-w-6xl 
          bg-white rounded-2xl sm:rounded-[2.5rem] 
          overflow-hidden shadow-2xl
          flex flex-col lg:flex-row
          max-h-[95vh]
        "
      >
        {/* Close Button */}
        <button
          onClick={() => setSelectedService(null)}
          className="absolute top-3 right-3 sm:top-6 sm:right-6 z-50 bg-slate-100 hover:bg-orange-500 hover:text-white transition-all p-2 sm:p-3 rounded-full"
        >
          <X size={20} />
        </button>

        {/* LEFT: IMAGE GRID */}
       <div className="w-full lg:w-3/5 p-3 sm:p-6 bg-slate-50 overflow-y-auto">
        <div className="grid grid-cols-3 sm:grid-cols-3 gap-2">
          {selectedService.images.map((img, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.08 }}
              className="rounded-lg overflow-hidden shadow-sm h-24 sm:h-28 md:h-32"
            >
              <img
                src={img}
                alt="work"
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}
        </div>
      </div>

        {/* RIGHT: CONTENT */}
        <div className="w-full lg:w-2/5 p-5 sm:p-8 lg:p-12 overflow-y-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 mb-4">
            {selectedService.title}
          </h2>

          <div
            className={`h-1 w-16 mb-6 bg-gradient-to-r ${selectedService.color}`}
          ></div>

          <div className="space-y-4">
            {selectedService.details.map((detail, i) => (
              <div key={i} className="flex gap-3 items-start">
                <CheckCircle2
                  className="text-orange-500 mt-1 flex-shrink-0"
                  size={18}
                />
                <p className="text-sm sm:text-base text-slate-700 font-medium">
                  {detail}
                </p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleEnquiry}
            className="mt-8 w-full sm:w-auto bg-slate-950 text-white px-6 py-3 rounded-xl font-bold uppercase text-xs tracking-widest hover:bg-orange-500 transition"
          >
            Enquire Now
          </button>
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>
    </div>
    <ServicesOnline />
    </>
  );
};

export default ServicesPage;
