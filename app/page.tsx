import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import RoleFit from "@/components/RoleFit";
import Numbers from "@/components/Numbers";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Principles from "@/components/Principles";
import Journey from "@/components/Journey";
import Skills from "@/components/Skills";
import Recognition from "@/components/Recognition";
import Writing from "@/components/Writing";
import Contact from "@/components/Contact";
import Terminal from "@/components/Terminal";

export default function Home() {
  return (
    <>
      <a href="#fit" className="skip-link">
        Skip to main content
      </a>
      <Nav />
      <main>
        <Hero />
        <RoleFit />
        <Numbers />
        <Experience />
        <Projects />
        <Principles />
        <Journey />
        <Skills />
        <Recognition />
        <Writing />
      </main>
      <Contact />
      <Terminal />
    </>
  );
}
