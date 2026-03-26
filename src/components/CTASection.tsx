import { motion } from 'motion/react';

export default function CTASection() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* For Seekers */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="relative group p-12 rounded-[3rem] overflow-hidden bg-gradient-to-br from-[#0040C1] to-[#00277F] border border-white/5"
        >
          <div className="relative z-10">
            <h2 className="text-4xl font-headline font-extrabold text-white mb-6 leading-tight">Elevate your<br/>career path.</h2>
            <p className="text-white/80 text-lg mb-10 max-w-xs">Stop applying to hundreds of jobs. Let the right ones find you.</p>
            <button className="bg-white text-[#0040C1] px-8 py-4 rounded-2xl font-black text-lg hover:shadow-2xl transition-all">
              Get Started Free
            </button>
          </div>
          <div className="absolute bottom-0 right-0 w-64 h-64 translate-x-10 translate-y-10 opacity-30 group-hover:scale-110 transition-transform duration-700">
            <img 
              alt="Seekers" 
              className="rounded-3xl" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFC3RiEql0ZNRsYeAMwjaxCr_OqyKlFNfbx6HjCtqCBvewtdJIMyTO5TJC2nQvwBBbGAA-UDS-icyq0IvvXix81OXG2x00xMKcdBUPkAKpW1ze0guqqrq2qYA_X2UX99mwga-TuQ1JR4ksdEhQMqfssOCbQf86asVcRvJHkpYGw_8Nw17duKj_zFaP2QsD7c6_Bjd6UPXd-AT7oDFJMY-nbSP3fPNNxGmEFnrn8sTDbaASSy4ZDqAaLurjOSIeYmWRLT65WQbFww"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>

        {/* For Employers */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="relative group p-12 rounded-[3rem] overflow-hidden bg-surface-container-low border border-white/5"
        >
          <div className="relative z-10">
            <h2 className="text-4xl font-headline font-extrabold text-white mb-6 leading-tight">Hire the<br/>next-gen workforce.</h2>
            <p className="text-on-surface-variant text-lg mb-10 max-w-xs">Access a curated pool of elite talent matched by Joblet AI intelligence.</p>
            <button className="bg-primary-container text-[#b6c4ff] px-8 py-4 rounded-2xl font-black text-lg hover:shadow-2xl transition-all">
              Post a Role
            </button>
          </div>
          <div className="absolute bottom-0 right-0 w-64 h-64 translate-x-10 translate-y-10 opacity-10 group-hover:scale-110 transition-transform duration-700">
            <img 
              alt="Employers" 
              className="rounded-3xl" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCViwG2YzxDF9OnxMT1xFVvSQxTHZmkkIC9jWkyB_iB9Lei6HCSe9wCh8vR3-r_LXHnhlTg019WdIi7jPCVpG_cw2ZxzslmU7OwtwlL7hfUywF_6-g3d-AJi4Us8COxhOI9TV2vQUT9c8pnNUrjZJFD02SlCTWYXCihA8zI89pYesy7kteaFwvW4bbuelgWqr-gxm4r0gezuDyI4AHEfVk2WV_81HbLxnyFUTBhoGwdsKv8HBQvK5B800ei9QsxhDRGsK9fyItQIA"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
