import { BlurFade } from './BlurFade';

export function Portfolio() {
  return (
    <section id="work" className="max-w-7xl mx-auto px-6 pb-32">
      <BlurFade delay={0.2}>
        <div className="w-full aspect-[16/9] md:aspect-[21/9] rounded-[2.5rem] overflow-hidden bg-[#1a1a1a] shadow-2xl shadow-[#1a1a1a]/10 relative group cursor-pointer">
          <div className="absolute inset-0 bg-[#1a1a1a]/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
          <img 
            src="/portfolio-collage.jpg" 
            alt="Portfolio Collage" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        </div>
      </BlurFade>
    </section>
  );
}
