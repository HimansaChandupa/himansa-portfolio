import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import { profile } from './data/profile';
import About from './components/About';
import Education from './components/Education';
import Contact from './components/Contact';
import ChatBot from "./components/ChatBot";

export default function App() {
  return (
    <>
      <a href="#home" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:p-3 focus:text-black">Skip to content</a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <footer className="border-t border-white/10">
        <div className="page-width flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-slate-400">
          <p>{profile.name} · {profile.role}</p>
          <div className="flex items-center gap-5">
            {profile.github && <a className="hover:text-white" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}
            {profile.linkedin && <a className="hover:text-white" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            {profile.email && <a className="hover:text-white" href={'mailto:' + profile.email}>Email</a>}
          </div>
        </div>
      </footer>

      {(
        import.meta.env.DEV ||
        import.meta.env.VITE_SHOW_AI_CHAT === "true"
      ) && <ChatBot />}
      
    </>
  );
}
