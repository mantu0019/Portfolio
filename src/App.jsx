 
import About from "./components/About";
import HeroSection from "./components/HeroSection";
import LogoLoopImport from "./components/LogoLoopImport";
import Nav from "./components/Nav";
import ParticleField from "./components/ParticleField";
import ScrollToTop from "./components/ScrollToTop";
import Skills from "./components/Skills";

function App() {
  return (
    <div className="relative isolate min-h-screen bg-[#0D1014]">

      {/* Global Animated Background */}
      <ParticleField />

      {/* Website Content */}
      <div className="relative z-10">

        <Nav />

        <main>
          <HeroSection />

          <About />

          <Skills />
 

          {/* Projects */}
          {/* Contact */}
        </main>

      </div>

      {/* Back To Top */}
      <ScrollToTop />

    </div>
  );
}

export default App;
 