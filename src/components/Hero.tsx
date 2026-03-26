import { Search, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <header className="relative pt-40 pb-24 px-6 hero-gradient overflow-hidden">
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#b6c4ff]"></span>
          <span className="text-[10px] tracking-widest uppercase text-[#b6c4ff] font-semibold">Next-Gen Career Intelligence</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-6xl md:text-8xl font-black font-headline tracking-tighter text-white mb-8 leading-[0.9]"
        >
          Find work that<br/><span className="text-[#b6c4ff]">actually fits you.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Experience a recruitment platform that understands your worth. Powered by AI to match your specific skills with elite global opportunities.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="max-w-3xl mx-auto p-2 rounded-2xl bg-surface-container-low border border-white/5 shadow-2xl flex flex-col md:flex-row items-center gap-2 group focus-within:border-[#b6c4ff]/40 transition-all"
        >
          <div className="flex-1 flex items-center gap-3 px-4 w-full">
            <Search className="w-5 h-5 text-white/40" />
            <input 
              className="bg-transparent border-none focus:outline-none w-full text-white placeholder:text-white/20 py-3" 
              placeholder="Job title, keywords, or company..." 
              type="text"
            />
          </div>
          <div className="hidden md:block w-px h-8 bg-white/10"></div>
          <div className="flex-1 flex items-center gap-3 px-4 w-full">
            <MapPin className="w-5 h-5 text-white/40" />
            <input 
              className="bg-transparent border-none focus:outline-none w-full text-white placeholder:text-white/20 py-3" 
              placeholder="Remote or City" 
              type="text"
            />
          </div>
          <button className="w-full md:w-auto bg-primary-container text-white font-bold px-8 py-3 rounded-xl hover:bg-[#003ab1] transition-colors">
            Explore
          </button>
        </motion.div>

        <div className="absolute top-40 -right-20 w-56 h-56 opacity-20 hidden lg:block">
          <img 
            alt="Wave pattern" 
            className="rounded-3xl -rotate-6" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7AjmuQh2FJnXwHv-F5z5vfMlbEzFrgkdpU2qeuFyq51F_KdcJ7eFxBxD1wxNslfZUqlMyDeg5HN-vSLxxnI8YYfE7hUWp6a1-VyPVXwen0my-PTcov0PdyXBdcN_3nmCp5XpWBTz4jcpYnFJHF0iHgzi21ZACyg52ppXScz0tIi3RvBfOqrNgATHIFIV3eAAs-NiqB2wxofiKO5HrPdvFckSPViFPf8t5j9qi2vcA6O4Mz859jNp7PCetfJe5XrdaNbjo3__2Ow"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </header>
  );
}
