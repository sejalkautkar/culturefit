import { ClosingSection } from './components/ClosingSection';
import { ConceptSection } from './components/ConceptSection';
import { DesignSystemSection } from './components/DesignSystemSection';
import { HeroSection } from './components/HeroSection';
import { OpportunitySection } from './components/OpportunitySection';
import { ShowcaseSection } from './components/ShowcaseSection';
import { TeardownSection } from './components/TeardownSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#ECECEF] text-[#111111] font-sans antialiased selection:bg-black selection:text-white py-6 md:py-10 px-3 md:px-6">
      <main className="max-w-[1200px] mx-auto space-y-8">
        <HeroSection />
        <TeardownSection />
        <OpportunitySection />
        <DesignSystemSection />
        <ConceptSection />
        <ShowcaseSection />
        <ClosingSection />
      </main>
    </div>
  );
}
