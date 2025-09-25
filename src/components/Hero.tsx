import React from 'react';
import { Github, Linkedin, Mail, MapPin, Download } from 'lucide-react';
import { Boxes } from './UI/background-boxes';

const Hero: React.FC = () => {
  return (
  <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900 relative overflow-hidden">
      {/* Profile picture beside intro heading */}
      <Boxes className='z-20' />
      <div className="absolute right-40 top-1/3 lg:top-1/4 z-40">
        <div className="w-56 h-56 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full shadow-2xl flex items-center justify-center hover-glow animate-pulse-glow relative">
          <img
            src="/avatar.png"
            alt="Zoha Javaid Profile"
            className="w-52 h-52 object-cover rounded-full border-4 border-white dark:border-gray-800 shadow-lg"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          
        </div>
      </div>
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

  <div className="container mx-auto px-2 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between max-w-6xl mx-auto">
          {/* Left side - Text content */}
          <div className="lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0">
            <div className="animate-fade-in-up">
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight mt-12">
                Hi, I'm{' '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent ">
                  Zoha
                </span>
              </h1>
              <h2 className="text-2xl lg:text-3xl font-semibold text-gray-700 dark:text-gray-300 mb-6">
                Engineering Student & Aspiring Software Developer
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-lg">
                Passionate about building scalable, efficient solutions with strong problem-solving skills and a commitment to continuous learning.
              </p>
            </div>

            {/* Contact info */}
            <div className="animate-fade-in-up animation-delay-300 mb-8">
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <MapPin size={16} />
                  <span>Kanpur, UP</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={16} />
                  <span>zohajavaid02@gmail.com</span>
                </div>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="animate-fade-in-up animation-delay-500 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                View My Work
              </button>
              <button className="border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 flex items-center gap-2">
                <Download size={20} />
                Resume
              </button>
            </div>

            {/* Social links */}
            <div className="animate-fade-in-up animation-delay-700 flex justify-center lg:justify-start gap-6 mt-8">
              <a
                href="https://github.com/ZohaJavaid02"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transform hover:scale-110 transition-all duration-300"
              >
                <Github size={24} />
              </a>
              <a
                href="https://linkedin.com/in/zoha-javaid02"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transform hover:scale-110 transition-all duration-300"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="mailto:zohajavaid02@gmail.com"
                className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transform hover:scale-110 transition-all duration-300"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hover-scale cursor-pointer">
        <div className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-400 dark:bg-gray-600 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;



// // import React from "react";import React from "react";
// import { Github, Linkedin, Mail, MapPin, Download } from "lucide-react";
// import { Boxes } from "./UI/background-boxes";

// const Hero: React.FC = () => {
//   return (
//     <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900 relative overflow-hidden">
//       {/* BACKGROUND: boxes at very back and do NOT capture clicks */}
//       <div className="absolute inset-0 z-0 pointer-events-none">
//         <Boxes className="absolute inset-0" />
//         {/* optional extra blurred blobs (kept pointer-events-none) */}
//         <div className="absolute inset-0 overflow-hidden pointer-events-none">
//           <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20"></div>
//           <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20"></div>
//           <div className="absolute top-40 left-40 w-80 h-80 bg-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-20"></div>
//         </div>
//       </div>

//       {/* Avatar — above background but below main content if desired */}
//       <div className="absolute right-40 top-1/3 lg:top-1/4 z-20 pointer-events-none">
//         <div className="w-56 h-56 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full shadow-2xl flex items-center justify-center relative">
//           <img
//             src="/avatar.png"
//             alt="Zoha Javaid Profile"
//             className="w-52 h-52 object-cover rounded-full border-4 border-white dark:border-gray-800 shadow-lg"
//             onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
//           />
//         </div>
//       </div>

//       {/* MAIN CONTENT — above backgrounds and interactive */}
//       <div className="container mx-auto px-2 relative z-30 pointer-events-auto">
//         <div className="flex flex-col lg:flex-row items-center justify-between max-w-6xl mx-auto">
//           <div className="lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0">
//             <div>
//               <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight mt-12">
//                 Hi, I'm{" "}
//                 <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//                   Zoha
//                 </span>
//               </h1>
//               <h2 className="text-2xl lg:text-3xl font-semibold text-gray-700 dark:text-gray-300 mb-6">
//                 Engineering Student & Aspiring Software Developer
//               </h2>
//               <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-lg">
//                 Passionate about building scalable, efficient solutions with strong problem-solving skills and a commitment to continuous learning.
//               </p>
//             </div>

//             <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-sm text-gray-600 dark:text-gray-400 mb-8">
//               <div className="flex items-center gap-2">
//                 <MapPin size={16} />
//                 <span>Kanpur, UP</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <Mail size={16} />
//                 <span>zohajavaid02@gmail.com</span>
//               </div>
//             </div>

//             <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
//               <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
//                 View My Work
//               </button>
//               <button className="border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 flex items-center gap-2">
//                 <Download size={20} />
//                 Resume
//               </button>
//             </div>

//             <div className="flex justify-center lg:justify-start gap-6 mt-8">
//               <a href="https://github.com/ZohaJavaid02" target="_blank" rel="noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 transform hover:scale-110 transition-all duration-300"><Github size={24} /></a>
//               <a href="https://linkedin.com/in/zoha-javaid02" target="_blank" rel="noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 transform hover:scale-110 transition-all duration-300"><Linkedin size={24} /></a>
//               <a href="mailto:zohajavaid02@gmail.com" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 transform hover:scale-110 transition-all duration-300"><Mail size={24} /></a>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Scroll indicator */}
//       <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hover-scale cursor-pointer z-40">
//         <div className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex justify-center">
//           <div className="w-1 h-3 bg-gray-400 dark:bg-gray-600 rounded-full mt-2 animate-pulse"></div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;

// // import { motion } from "framer-motion";
// // import { cn } from "@/lib/utils";




