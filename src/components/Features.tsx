import { Sparkles, FileText, Mic2, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Features() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24">
      <div className="mb-16">
        <h2 className="text-4xl font-headline font-bold tracking-tight mb-4">The Joblet Ecosystem</h2>
        <p className="text-on-surface-variant max-w-xl">Intelligent tools designed to automate the mundane and amplify your professional presence.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* JobMatch AI */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="md:col-span-2 group relative overflow-hidden bg-surface-container-low rounded-[2rem] p-10 transition-all duration-500 border border-white/5"
        >
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-primary-container/20 flex items-center justify-center mb-6 text-[#b6c4ff]">
                <Sparkles className="w-6 h-6 fill-current" />
              </div>
              <h3 className="text-3xl font-headline font-bold mb-4">JobMatch AI</h3>
              <p className="text-on-surface-variant max-w-md leading-relaxed">Our neural matching engine analyzes 50+ data points from your profile to find high-affinity roles that traditional filters miss.</p>
            </div>
            <div className="mt-12 flex items-center gap-4">
              <span className="text-[#b6c4ff] font-semibold flex items-center gap-2 group-hover:translate-x-2 transition-transform cursor-pointer">
                Learn more <ArrowRight className="w-5 h-5" />
              </span>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 group-hover:opacity-20 transition-opacity">
            <img 
              alt="Circuit board" 
              className="h-full w-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSTnLSfcarZwkNn6csIid95nYGleXbPAnZe89PIZp1Fu1Uh6mByYn8SOZcLmrxoBc1mUo2Fp9lDFf4gnTJXOA4ZxsKvoU1HMgr0aukcYi5r8VPn56uDkTin0DyDY3G9mc6xDkIjdcEoI7CqVY-ApJ9ifhtfZuQlzhcQ2sHEajMW3jKgaKZopUJzvqQdG8XwWGXOpDHDCs32s4fJRFFjmyVi0PWHuJKVSkT-de3WKlDZNTgytri3dUb1256-kmu35IzkJAcnGuXHQ"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>

        {/* ApplyAI */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-surface-container-low rounded-[2rem] p-10 transition-all duration-500 border border-white/5"
        >
          <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 text-white/60">
            <FileText className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-headline font-bold mb-4">ApplyAI</h3>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-8">Tailor every resume and cover letter to specific job descriptions with one click. 10x higher response rates guaranteed.</p>
          <div className="aspect-square rounded-2xl overflow-hidden grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
            <img 
              alt="Workspace" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBR9ZuXuj1FfsOcYkhqiIZQgblJUaX3-_IRGgBjSzQ57rkAQ7O5rPKfqJmsclG5GRkxaABmeSZYxxshTR0I9y0rTHXKYSq51mslmLy7O5ShIQ_ULOvUBaN191g3cbqU0L6t-ULIoP5kcqVzGaMtF-gYN4JQcSg32e_ZjYVTXSj3pPNJxuX0TPE2KKPt19c8JO2mObLY5h1QC2DjY8NZMS36LPYWa6A_J7kwUm30gh5nVYQeopSePyNDvjI2WpqfIURw6kF2_teig"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>

        {/* InterviewAI */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-surface-container-low rounded-[2rem] p-10 transition-all duration-500 border border-white/5"
        >
          <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 text-white/60">
            <Mic2 className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-headline font-bold mb-4">InterviewAI</h3>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-8">Real-time interview simulation and feedback. Perfect your pitch before you even step into the virtual room.</p>
          <div className="h-32 bg-surface-container-lowest rounded-2xl flex items-center justify-center border border-white/5">
            <div className="flex gap-1 items-end h-8">
              <motion.div animate={{ height: [16, 32, 16] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1 bg-[#b6c4ff] rounded-full" />
              <motion.div animate={{ height: [32, 16, 32] }} transition={{ repeat: Infinity, duration: 1.2 }} className="w-1 bg-[#b6c4ff] rounded-full" />
              <motion.div animate={{ height: [24, 40, 24] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-1 bg-[#b6c4ff] rounded-full" />
              <motion.div animate={{ height: [40, 24, 40] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-1 bg-[#b6c4ff] rounded-full" />
              <motion.div animate={{ height: [20, 32, 20] }} transition={{ repeat: Infinity, duration: 1.1 }} className="w-1 bg-[#b6c4ff] rounded-full" />
            </div>
          </div>
        </motion.div>

        {/* Industry Leaders */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="md:col-span-2 bg-primary-container rounded-[2rem] p-10 text-white flex items-center justify-between overflow-hidden relative border border-white/5"
        >
          <div className="relative z-10">
            <h3 className="text-3xl font-headline font-bold mb-4">Industry Leaders</h3>
            <p className="text-white/70 max-w-sm mb-8">Join the top 1% of talent in these fast-growing sectors.</p>
            <div className="flex flex-wrap gap-3">
              {['FinTech', 'Cybersecurity', 'SaaS', 'AI/ML', 'Green Energy'].map(tag => (
                <span key={tag} className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-xs font-semibold">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="hidden lg:block w-1/3 rotate-12 translate-x-10 translate-y-10">
            <img 
              alt="Earth view" 
              className="rounded-[2rem]" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYuL-Y5seon_BwTMmHYD3PcZ1rt6Mid91tkbNYgDL-4M3Dz0WttJ0CirHADDR1lPkL7q0qlbVyczRvWP-_RFCw4_8q3MXL_SLNXxHTaG4xSwxQpOcUwGWFMaI4nLZKWp15SSdQ88KqfNYBJZ7zFJFmqTKXhDa0SIG6d8uDRWyi5vSNgWwfbZP3CmmxbcRGg1AxhkLskP2QlBNnIiMok7q79FAwkr_G-wo_ZGyAiOvIpXnzusdHjKMeLOWZGo-wJNKPXr53VoHOFw"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
