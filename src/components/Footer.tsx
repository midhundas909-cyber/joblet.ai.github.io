import { Globe, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full rounded-t-[3rem] mt-20 bg-[#1C1B1B]">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-12 py-20 max-w-7xl mx-auto">
        <div className="col-span-1 md:col-span-1">
          <div className="text-xl font-black text-white mb-4 font-headline">Joblet AI</div>
          <p className="text-white/40 text-sm leading-relaxed mb-8 max-w-[200px]">
            The future of recruitment, engineered for precision and human connection.
          </p>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:text-white transition-colors cursor-pointer">
              <Globe className="w-5 h-5" />
            </div>
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:text-white transition-colors cursor-pointer">
              <Mail className="w-5 h-5" />
            </div>
          </div>
        </div>
        
        <div>
          <h5 className="text-xs uppercase tracking-widest text-[#b6c4ff] font-bold mb-6">Product</h5>
          <ul className="space-y-4">
            {['Find Jobs', 'Salaries', 'AI Tools', 'Pricing'].map(item => (
              <li key={item}>
                <a className="text-white/40 hover:text-[#B6C4FF] transition-all duration-300 text-sm hover:translate-x-1 inline-block" href="#">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h5 className="text-xs uppercase tracking-widest text-[#b6c4ff] font-bold mb-6">Company</h5>
          <ul className="space-y-4">
            {['About Us', 'Careers', 'Press', 'Contact'].map(item => (
              <li key={item}>
                <a className="text-white/40 hover:text-[#B6C4FF] transition-all duration-300 text-sm hover:translate-x-1 inline-block" href="#">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h5 className="text-xs uppercase tracking-widest text-[#b6c4ff] font-bold mb-6">Legal</h5>
          <ul className="space-y-4">
            {['Privacy Policy', 'Terms of Service', 'Cookie Settings'].map(item => (
              <li key={item}>
                <a className="text-white/40 hover:text-[#B6C4FF] transition-all duration-300 text-sm hover:translate-x-1 inline-block" href="#">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-12 py-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-white/20 text-xs uppercase tracking-widest">© 2024 Joblet AI. Engineered for the next-gen workforce.</p>
        <div className="flex gap-8">
          <span className="text-white/20 text-xs uppercase tracking-widest">v1.2.0 stable</span>
          <span className="text-white/20 text-xs uppercase tracking-widest">system status: operational</span>
        </div>
      </div>
    </footer>
  );
}
