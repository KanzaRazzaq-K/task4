import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BelowHero from "./components/BelowHero";
import Features from "./components/Features";
import Stats from "./components/Stats";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <Navbar />
      <main>
        <Hero />
        <BelowHero />
        <Features />
        <Testimonials />
        <Stats />
        
      </main>
      <Footer />
    </div>
  );
}

export default App;