import useAnimations from "./useAnimations";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Spotlight from "./components/Spotlight";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import ConnectDock from "./components/ConnectDock";

export default function App() {
  useAnimations();
  return (
    <>
      <Navbar />
      <ConnectDock />
      <main>
        <Hero />
        <Education />
        <Skills />
        <Experience />
        <Projects />
        <Spotlight />
        <Certificates />
      </main>
      <Contact />
    </>
  );
}