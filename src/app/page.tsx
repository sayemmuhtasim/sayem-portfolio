import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";
import Background from "@/components/Background";

export default function HomePage() {
  return (
    <main className="min-h-screen text-white">
      <Background />
      <Navbar />
      <div className="mx-auto w-full max-w-6xl px-4">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}