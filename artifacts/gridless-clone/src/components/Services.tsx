import { useState } from 'react';
import { BlurFade } from './BlurFade';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const services = [
  {
    id: '01',
    title: 'Product Design',
    desc: 'From zero to one. We build scalable digital products that users actually love to use. Wireframes, high-fidelity UI, prototyping, and testing.',
    image: '/service-product-design.jpg'
  },
  {
    id: '02',
    title: 'App Development',
    desc: 'Native and cross-platform apps built for speed, performance, and beautiful interactions. We handle everything from the frontend to complex backend integrations.',
    image: '/service-app-dev.jpg'
  },
  {
    id: '03',
    title: 'Brand Identity',
    desc: 'Stand out in a sea of boring. We create bold visual identities that demand attention. Logos, typography, color palettes, and comprehensive brand guidelines.',
    image: '/service-branding.jpg'
  },
  {
    id: '04',
    title: 'Launch & Scale',
    desc: 'Go to market with a bang. We help you launch, optimize, and scale your product. Conversion rate optimization, analytics, and marketing sites that convert.',
    image: '/service-launch.jpg'
  }
];

export function Services() {
  const [openId, setOpenId] = useState('01');

  return (
    <section id="services" className="bg-[#1a1a1a] text-[#e8e8e8] py-24 md:py-32 rounded-t-[3rem] md:rounded-t-[4rem] relative z-10 shadow-[0_-20px_50px_rgba(0,0,0,0.1)]">
      <div className="max-w-7xl mx-auto px-6">
        <BlurFade>
          <h2 className="text-4xl md:text-7xl font-['Oi'] mb-16 md:mb-24 text-[#e8e8e8] uppercase">What We Do</h2>
        </BlurFade>
        
        <div className="flex flex-col border-t border-gray-800">
          {services.map((svc, idx) => {
            const isOpen = openId === svc.id;
            return (
              <BlurFade key={svc.id} delay={idx * 0.1}>
                <div className="border-b border-gray-800 group">
                  <div 
                    className={`flex items-center justify-between py-8 md:py-10 cursor-pointer transition-colors ${isOpen ? 'text-[#E35A2B]' : 'text-white group-hover:text-gray-300'}`}
                    onClick={() => setOpenId(isOpen ? '' : svc.id)}
                  >
                    <div className="flex items-center gap-6 md:gap-12">
                      <span className="text-xl md:text-2xl font-mono text-gray-500 font-medium">{svc.id}</span>
                      <h3 className="text-3xl md:text-5xl font-bold uppercase tracking-tight">{svc.title}</h3>
                    </div>
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-current flex items-center justify-center shrink-0 transition-transform duration-300">
                      {isOpen ? <Minus className="w-6 h-6 md:w-8 md:h-8" /> : <Plus className="w-6 h-6 md:w-8 md:h-8" />}
                    </div>
                  </div>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                        className="overflow-hidden"
                      >
                        <div className="grid md:grid-cols-2 gap-8 md:gap-16 pb-12 pt-2 md:pt-4">
                          <div className="flex flex-col justify-center">
                            <p className="text-xl md:text-2xl leading-relaxed text-gray-400 mb-8 font-medium">
                              {svc.desc}
                            </p>
                            <div>
                              <button className="text-white font-bold text-lg md:text-xl border-b-2 border-[#E35A2B] pb-1 hover:text-[#E35A2B] transition-colors inline-flex items-center gap-2">
                                Explore {svc.title.toLowerCase()}
                              </button>
                            </div>
                          </div>
                          <div className="rounded-[2rem] overflow-hidden aspect-[4/3] md:aspect-video bg-gray-900 shadow-2xl relative">
                            <div className="absolute inset-0 bg-[#E35A2B]/10 mix-blend-overlay z-10"></div>
                            <img src={svc.image} alt={svc.title} className="w-full h-full object-cover scale-100 hover:scale-105 transition-transform duration-700 ease-out" />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </BlurFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
