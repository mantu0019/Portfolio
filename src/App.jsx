import { lazy, Suspense } from "react";

import Nav from "./components/Nav";
import ParticleField from "./components/ParticleField";
import ScrollToTop from "./components/ScrollToTop";
import Loading from "./components/Loading";
import PerformanceProvider from "./components/PerformanceProvider";
import InspectorEasterEgg from "./components/InspectorEasterEgg";

const About = lazy(() => import("./components/About"));
const Contact = lazy(() => import("./components/Contact"));
const HeroSection = lazy(() => import("./components/HeroSection"));
const ProjectSection = lazy(() => import("./components/ProjectSection"));
const Skills = lazy(() => import("./components/Skills"));

function App() {
  return (
    <PerformanceProvider>
      {(performance) => (
        <div className="relative isolate min-h-screen bg-[#0D1014]">

          {/* Global Animated Background */}
          {performance.enableParticles && performance.isVisible && (
            <ParticleField />
          )}

          {/* Website Content */}
          <div className="relative z-10">

            <Nav />

            <main>
              <Suspense fallback={<Loading />}>
                <HeroSection />
                <About />
                <Skills />
                <ProjectSection />
                <Contact />
                <InspectorEasterEgg/>
              </Suspense>
            </main>

          </div>

          <ScrollToTop />

        </div>
      )}
    </PerformanceProvider>
  );
}

export default App;