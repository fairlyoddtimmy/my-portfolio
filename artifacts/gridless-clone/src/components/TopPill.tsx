import { ArrowRight } from 'lucide-react';
import { BlurFade } from './BlurFade';

export function TopPill() {
  return (
    <div className="w-full flex justify-center pt-4 px-4">
      <BlurFade delay={0.1}>
        <div className="bg-[#1a1a1a] text-white rounded-full py-2 px-4 flex items-center gap-3 text-sm font-medium shadow-md">
          <span className="bg-[#E35A2B] text-white text-xs px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">New</span>
          <span>We're taking on new projects for Q3</span>
          <ArrowRight className="w-4 h-4 text-[#E35A2B]" />
        </div>
      </BlurFade>
    </div>
  );
}
