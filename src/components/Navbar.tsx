import { motion } from 'motion/react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#131313]/80 backdrop-blur-xl border-b border-white/5">
      <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-8">
          <div className="text-2xl font-bold tracking-tighter text-white font-headline flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-container rounded-lg flex items-center justify-center">
              <span className="text-[#b6c4ff] font-black text-xl">J</span>
            </div>
            Joblet AI
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a className="text-[#B6C4FF] font-semibold border-b-2 border-[#0040C1] pb-1 text-sm" href="#">Find Jobs</a>
            <a className="text-white/60 hover:text-white transition-colors text-sm" href="#">Companies</a>
            <a className="text-white/60 hover:text-white transition-colors text-sm" href="#">Salaries</a>
            <a className="text-white/60 hover:text-white transition-colors text-sm" href="#">Resources</a>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-white/60 hover:text-white transition-colors text-sm px-4 py-2">Sign In</button>
          <motion.button 
            whileHover={{ scale: 0.95 }}
            whileTap={{ scale: 0.9 }}
            className="bg-primary-container text-[#b6c4ff] font-semibold px-6 py-2.5 rounded-full text-sm"
          >
            Post a Job
          </motion.button>
        </div>
      </div>
    </nav>
  );
}
