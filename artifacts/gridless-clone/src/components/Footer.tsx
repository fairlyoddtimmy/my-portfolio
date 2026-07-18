import { BlurFade } from './BlurFade';
import { ArrowUpRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] pt-0 pb-12 text-white">
      <div className="max-w-7xl mx-auto px-6 border-t border-gray-800 pt-20">
        <div className="grid md:grid-cols-2 gap-12 mb-20 items-end">
          <BlurFade>
            <div className="text-5xl md:text-8xl lg:text-9xl font-['Oi'] tracking-tighter text-[#e8e8e8] leading-[1]">
              READY TO<br/>
              <span className="text-[#E35A2B]">START?</span>
            </div>
          </BlurFade>
          
          <BlurFade delay={0.2} className="flex flex-col items-start md:items-end justify-end space-y-8">
            <p className="text-xl md:text-2xl text-gray-400 max-w-sm md:text-right font-medium">
              Stop wasting time with typical agencies. Let's build something bold.
            </p>
            <button className="bg-[#E35A2B] text-white px-8 py-5 rounded-full text-xl font-bold hover:bg-white hover:text-[#1a1a1a] transition-all duration-300 flex items-center gap-2 group">
              Book a Call <ArrowUpRight className="w-6 h-6 group-hover:rotate-45 transition-transform" />
            </button>
          </BlurFade>
        </div>

        <BlurFade delay={0.3}>
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-800 text-gray-500 font-semibold text-sm gap-6">
            <div>© {new Date().getFullYear()} Gridless Studio. All rights reserved.</div>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">Dribbble</a>
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            </div>
          </div>
        </BlurFade>
      </div>
    </footer>
  );
}
