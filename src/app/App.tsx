import { HeroSection } from './components/HeroSection';
import { TeamSection } from './components/TeamSection';
import { AboutRistek } from './components/AboutRistek';
import { TimelineProker } from './components/TimelineProker';
import { ThankYou } from './components/ThankYou';

export default function App() {
  return (
    <div className="size-full">
      <HeroSection />
      <TeamSection />
      <AboutRistek />
      <TimelineProker />
      <ThankYou />
    </div>
  );
}