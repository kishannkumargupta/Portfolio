import { Component, type ReactNode } from "react";

import { AuroraBackground } from "@/components/portfolio/AuroraBackground";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About, Experience } from "@/components/portfolio/AboutExperience";
import { Projects } from "@/components/portfolio/Projects";
import { AgentShowcase } from "@/components/portfolio/AgentShowcase";
import { TechStack } from "@/components/portfolio/TechStack";
import { Profiles, Education } from "@/components/portfolio/ProfilesEducation";
import { Contact } from "@/components/portfolio/Contact";
import { reportAppError } from "@/lib/error-reporting";

// A plain React error boundary. If any section below throws while rendering,
// this catches it and shows a fallback instead of a blank white page.
// This is standard React — class components are the only way to implement
// an error boundary (there's no hook for it yet).
class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    reportAppError(error, { boundary: "app_error_boundary" });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-background px-4">
          <div className="max-w-md text-center">
            <h1 className="text-xl font-semibold tracking-tight text-foreground">
              This page didn't load
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Something went wrong. Try refreshing the page.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Refresh
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <div className="relative min-h-screen overflow-x-hidden">
        <AuroraBackground />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <AgentShowcase />
          <TechStack />
          <Profiles />
          <Education />
          <Contact />
        </main>
      </div>
    </ErrorBoundary>
  );
}
