import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Job } from '../types';

const JOBS: Job[] = [
  {
    id: '1',
    title: 'Senior Product Designer',
    company: 'TechCorp',
    location: 'San Francisco, CA (Remote)',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDY1SK2Vy3qZv63Rw7AtRRlqHkAe78ZcEJU7XVGDLz3KRDMgI7Ws5qiyn92EBg7mXpjbV-GPwr1MOiw_isJYRnlZp8dCM6bzCZf5SZP9QtCwDewyVR2lJhiN_qDNk8_0za3ppQZ7LSEafMuxBduwFgIT2-s4vgyO3UVPJtHAS0kjCzkOQORYETSYdJj5GyciBi6M1DbzD79EZMRiQNOgqYC5zem-auglEi7TduSLUN-P6GyalXqZUw0uvMYaX4yAqbG8RVzJb0nXQ',
    tags: ['Design', 'Full-time'],
    salary: '$160k - $220k',
    type: 'Full-time'
  },
  {
    id: '2',
    title: 'AI Research Engineer',
    company: 'GrowthLabs',
    location: 'London, UK',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCINoRUYuPPAs3I8h7RirUlzokg6UfTi27pnswdJMzG3tNMm6pUSwUyD_-3_k2h9TT66v02cJW4cT0CAN3zaegWLnXvGfcY9Lcfa9bDIPQ8LGycixYIh8_Gl0-5BVpUIyHRM8hSn0C3Bwe5tl2vnSRtGtgBoKxOSQ53wTEPIG8HcGMrg2tJ-AQ2bdeht9gJspAYOrZVr4Hd1777nn5WIKqNAYasR7zgwPY8VkxyDu4hA-LXTy8kYcALo-5R0OVaT7vWsEex8sMHrA',
    tags: ['Engineering', 'Hybrid'],
    salary: '$140k - $190k',
    type: 'Hybrid'
  },
  {
    id: '3',
    title: 'Head of Growth',
    company: 'StartupXYZ',
    location: 'Berlin, DE (Remote)',
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAd_Rw-fLh9uQLbb3bf2WzjVoFobtQ91aeeVPehI-uoJ23l0JRmJyKQyAeQgZ7_u9xQIPOVgwZP7o3xzIyIyjA_AktsFq_MX1HGsDSal0L429iJqpljko2K1R51VSb1ORZ7FEWJBWx4h9_lRDqOZHDOAsF_d17k5wxlk9cplp5xsnQqhKLPJSZZtPqvrCe4ElHRcTzJCw9Ci4cnWSX1lf8ci7_N21OZhzormmCEMW0R4k8q10jeXCU6vsol9Av0o1Mx9IeXKQYcdw',
    tags: ['Marketing', 'Full-time'],
    salary: '$120k - $175k',
    type: 'Full-time'
  }
];

export default function JobListings() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24 bg-surface-container-low/30 rounded-[3rem]">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <h2 className="text-4xl font-headline font-bold tracking-tight mb-4">Top Roles this Week</h2>
          <p className="text-on-surface-variant">Vetted opportunities from top-tier organizations.</p>
        </div>
        <a className="text-[#b6c4ff] font-semibold flex items-center gap-2 group" href="#">
          View all listings <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        {JOBS.map((job) => (
          <motion.div 
            key={job.id}
            whileHover={{ scale: 1.01 }}
            className="group bg-surface-container rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between hover:bg-surface-container-high transition-all border border-transparent hover:border-white/5"
          >
            <div className="flex items-center gap-6 mb-4 md:mb-0 w-full md:w-auto">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center p-2">
                <img 
                  alt={job.company} 
                  className="w-full h-full object-contain rounded-lg" 
                  src={job.logo}
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h4 className="text-xl font-headline font-bold text-white group-hover:text-[#b6c4ff] transition-colors">{job.title}</h4>
                <p className="text-on-surface-variant text-sm flex items-center gap-2">
                  {job.company} <span className="w-1 h-1 bg-white/20 rounded-full"></span> {job.location}
                </p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4 items-center w-full md:w-auto">
              <div className="flex gap-2">
                {job.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-surface-container-lowest rounded-lg text-xs font-medium text-white/40">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-6">
                <span className="text-white font-headline font-bold">{job.salary}</span>
                <button className="px-6 py-2.5 rounded-xl bg-[#b6c4ff]/10 text-[#b6c4ff] font-bold hover:bg-[#b6c4ff] hover:text-[#001550] transition-all">
                  Apply Now
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
