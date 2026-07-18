import { BlurFade } from './BlurFade';

export function Navbar() {
  return (
    <BlurFade delay={0.2} className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
      <div className="text-2xl font-bold font-['Oi'] tracking-tighter cursor-pointer">GRIDLESS</div>
      <div className="hidden md:flex items-center gap-8 font-medium">
        <a href="#services" className="hover:text-[#E35A2B] transition-colors">Services</a>
        <a href="#pricing" className="hover:text-[#E35A2B] transition-colors">Pricing</a>
        <a href="#work" className="hover:text-[#E35A2B] transition-colors">Work</a>
      </div>
      <button className="bg-[#E35A2B] text-white px-6 py-2.5 rounded-full font-bold hover:bg-[#1a1a1a] transition-all duration-300">
        Let's Talk
      </button>
    </BlurFade>
  );
}
