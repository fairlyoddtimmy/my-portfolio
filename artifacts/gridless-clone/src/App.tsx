import { TopPill } from './components/TopPill';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Portfolio } from './components/Portfolio';
import { Services } from './components/Services';
import { Comparison } from './components/Comparison';
import { WorksPricing } from './components/WorksPricing';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="bg-[#e8e8e8] min-h-screen text-[#1a1a1a] font-sans selection:bg-[#E35A2B] selection:text-white overflow-x-hidden">
      <TopPill />
      <Navbar />
      <main>
        <Hero />
        <Portfolio />
        <Services />
        <Comparison />
        <WorksPricing />
      </main>
      <Footer />
    </div>
  );
}

export default App;
