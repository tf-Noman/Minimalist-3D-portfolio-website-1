import { Component, useCallback, useState, type ReactNode } from "react";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ResumeModal } from "@/components/ResumeModal";

class RootBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) {
      return (
        <div className="flex min-h-screen items-center justify-center p-8 text-center">
          <div>
            <p className="font-display text-[36px] leading-tight">Something went wrong.</p>
            <p className="mt-2 text-ink-2">The page hit an unexpected error.</p>
            <button type="button" className="btn btn-primary mt-6" onClick={() => window.location.reload()}>
              Reload page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const openResume = useCallback(() => setResumeOpen(true), []);
  const closeResume = useCallback(() => setResumeOpen(false), []);

  return (
    <RootBoundary>
      <div id="site">
        <Nav onResume={openResume} />
        <main>
          <Hero />
          <Projects />
          <About />
          <Skills />
          <Certifications onResume={openResume} />
          <Contact />
        </main>
        <Footer />
      </div>
      <ResumeModal open={resumeOpen} onClose={closeResume} />
      <div className="grain" aria-hidden="true" />
    </RootBoundary>
  );
}
