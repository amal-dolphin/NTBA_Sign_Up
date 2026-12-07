import "@/App.css";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { Starfield } from "@/components/site/Starfield";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { SignupSection } from "@/components/site/SignupSection";
import { ScreensSection } from "@/components/site/ScreensSection";
import { Benefits } from "@/components/site/Benefits";
import { Platform } from "@/components/site/Platform";
import { Trusted } from "@/components/site/Trusted";
import { Footer } from "@/components/site/Footer";

function App() {
  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-[#04050d] text-white overflow-x-clip" data-testid="landing-page">
        <Starfield />
        <div className="grain" aria-hidden />
        <Nav />
        <main className="relative z-10">
          <Hero />
          <ScreensSection />
          <Benefits />
          <Platform />
          <Trusted />
          <SignupSection />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}

export default App;
