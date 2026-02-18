import HeroSection from "@/components/home/hero-section";
import ScrollStory from "@/components/home/scroll-story";
import FeaturesSection from "@/components/home/features-section";
import ProcessTimeline from "@/components/home/process-timeline";
import SamplePreview from "@/components/home/sample-preview";
import FinalCTA from "@/components/home/final-cta";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ScrollStory />

      <FeaturesSection />
      <ProcessTimeline />
      <SamplePreview />
      <FinalCTA />
    </>
  );
}
