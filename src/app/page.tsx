import About from "@/components/About";
import ChatAddon from "@/components/ChatAddon";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Technologies from "@/components/Technologies";

export default function Home() {
  return (
    <main className="flex-1 animate-fade-in">
      <Hero />
      <About />
      <Technologies />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      <ChatAddon />
    </main>
  );
}
