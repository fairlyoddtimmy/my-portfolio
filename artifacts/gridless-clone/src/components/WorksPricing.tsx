import { BlurFade } from './BlurFade';
import { ArrowUpRight, Check } from 'lucide-react';

export function WorksPricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-[#1a1a1a] text-white rounded-t-[3rem] md:rounded-t-[4rem]">
      <div className="max-w-7xl mx-auto px-6">
        <BlurFade>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
            <h2 className="text-4xl md:text-7xl font-['Oi'] leading-tight">
              CLEAR PRICING.<br/>
              <span className="text-[#E35A2B]">NO SURPRISES.</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-400 max-w-md font-medium">
              Pause or cancel anytime. Choose the plan that fits your current speed.
            </p>
          </div>
        </BlurFade>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
          {/* Work / Visual Side */}
          <BlurFade delay={0.2}>
            <div className="rounded-[2.5rem] bg-[#e8e8e8] overflow-hidden h-full flex flex-col relative group min-h-[500px]">
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/20 to-transparent z-10 opacity-80"></div>
              <img src="/works-imac.jpg" alt="Our Work" className="w-full h-full object-cover absolute inset-0 group-hover:scale-105 transition-transform duration-700 ease-out" />
              <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 z-20">
                <h3 className="text-4xl font-bold mb-6 font-['Oi'] tracking-wide">SEE THE WORK</h3>
                <button className="bg-white text-[#1a1a1a] px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-[#E35A2B] hover:text-white transition-colors text-lg">
                  View Portfolio <ArrowUpRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </BlurFade>

          {/* Pricing Card */}
          <BlurFade delay={0.3}>
            <div className="bg-[#e8e8e8] text-[#1a1a1a] rounded-[2.5rem] p-8 md:p-12 flex flex-col h-full shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-white/40 to-transparent z-0 pointer-events-none"></div>
              <div className="relative z-10 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-8 gap-4">
                  <div>
                    <h3 className="text-3xl font-bold mb-2 tracking-tight">Design Partner</h3>
                    <p className="text-gray-600 font-medium text-lg">One request at a time. Pause anytime.</p>
                  </div>
                  <div className="bg-[#E35A2B] text-white text-xs md:text-sm px-4 py-1.5 rounded-full uppercase font-bold tracking-widest shrink-0 shadow-lg">
                    Popular
                  </div>
                </div>
                
                <div className="mb-10">
                  <div className="flex items-end gap-2">
                    <span className="text-6xl md:text-7xl font-['Oi'] tracking-tighter">$4,995</span>
                    <span className="text-xl md:text-2xl text-gray-500 font-medium pb-2 md:pb-4">/mo</span>
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-8 mb-10 flex-grow shadow-sm border border-gray-100">
                  <ul className="space-y-5">
                    {[
                      'One active request at a time',
                      'Average 48 hour delivery',
                      'Unlimited revisions',
                      'Async communication',
                      'Design & Webflow development',
                      'Pause or cancel anytime'
                    ].map((feature, i) => (
                      <li key={i} className="flex items-center gap-4">
                        <div className="bg-[#22c55e]/10 p-1.5 rounded-full shrink-0">
                          <Check className="w-5 h-5 text-[#22c55e]" strokeWidth={3} />
                        </div>
                        <span className="font-semibold text-gray-800 text-lg">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="w-full bg-[#1a1a1a] text-white py-5 rounded-full text-xl font-bold hover:bg-[#E35A2B] transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1 duration-300">
                  Get Started Now
                </button>
                <p className="text-center text-gray-500 mt-6 font-semibold">Book a 15-min intro call</p>
              </div>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
