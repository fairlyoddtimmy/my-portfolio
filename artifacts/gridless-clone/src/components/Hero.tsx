import { BlurFade } from './BlurFade';
import { ArrowUpRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 pt-20 pb-24 md:pt-32 md:pb-32 flex flex-col items-center text-center">
      <BlurFade delay={0.3}>
        <h1 className="text-5xl md:text-8xl lg:text-9xl font-['Oi'] leading-[1.1] mb-6 uppercase tracking-tight">
          Design that<br/>
          <span className="font-['Playfair_Display'] italic text-[#E35A2B] lowercase tracking-normal">actually</span> works
        </h1>
      </BlurFade>
      <BlurFade delay={0.4} className="max-w-2xl mx-auto mb-12">
        <p className="text-xl md:text-2xl text-gray-700 leading-relaxed font-medium">
          We build digital experiences that drive growth, ignoring the grid and breaking the rules. Bold, brutal, and brilliant.
        </p>
      </BlurFade>
      <BlurFade delay={0.5} className="flex flex-col sm:flex-row items-center gap-4">
        <button className="bg-[#1a1a1a] text-white px-8 py-4 rounded-full text-lg font-bold flex items-center justify-center gap-2 hover:bg-[#E35A2B] transition-colors w-full sm:w-auto">
          View Our Work
          <ArrowUpRight className="w-5 h-5" />
        </button>
        <button className="bg-transparent text-[#1a1a1a] border-2 border-[#1a1a1a] px-8 py-4 rounded-full text-lg font-bold hover:bg-[#1a1a1a] hover:text-white transition-colors w-full sm:w-auto">
          View Pricing
        </button>
      </BlurFade>
    </section>
  );
}
