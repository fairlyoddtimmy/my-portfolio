import { BlurFade } from './BlurFade';
import { CheckCircle2, XCircle } from 'lucide-react';

export function Comparison() {
  return (
    <section className="py-24 md:py-32 bg-[#e8e8e8]">
      <div className="max-w-7xl mx-auto px-6">
        <BlurFade>
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-4xl md:text-6xl font-['Oi'] mb-6 uppercase">Why Choose Us?</h2>
            <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto font-medium">We don't do typical agency BS. We deliver actual results, fast.</p>
          </div>
        </BlurFade>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
          {/* Bad Agency */}
          <BlurFade delay={0.2}>
            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-gray-200 h-full flex flex-col">
              <h3 className="text-3xl md:text-4xl font-bold mb-10 flex items-center gap-3">
                <span className="text-gray-400 font-['Playfair_Display'] italic font-normal">The typical</span>
                Agency
              </h3>
              <ul className="space-y-6 flex-grow">
                {['Endless discovery phases', 'Junior designers on your project', 'Hidden fees and retainers', 'Slow communication', 'Boring template designs'].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-gray-500">
                    <XCircle className="w-6 h-6 text-red-400 shrink-0" />
                    <span className="text-xl font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </BlurFade>

          {/* Gridless */}
          <BlurFade delay={0.3}>
            <div className="bg-[#1a1a1a] text-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-gray-800 relative overflow-hidden h-full flex flex-col group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#E35A2B]/10 blur-[80px] rounded-full group-hover:bg-[#E35A2B]/20 transition-colors duration-500"></div>
              <h3 className="text-3xl md:text-4xl font-bold mb-10 flex items-center gap-3 text-[#E35A2B]">
                <span className="font-['Oi'] uppercase tracking-tight">Gridless</span>
                <span className="font-['Playfair_Display'] italic text-white lowercase font-normal">way</span>
              </h3>
              <ul className="space-y-6 relative z-10 flex-grow">
                {['Direct access to founders', 'Senior talent only', 'Transparent flat pricing', 'Async but fast communication', 'Award-winning bold design'].map((item, i) => (
                  <li key={i} className="flex items-center gap-4">
                    <CheckCircle2 className="w-6 h-6 text-[#22c55e] shrink-0" />
                    <span className="text-xl font-medium text-gray-200">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
