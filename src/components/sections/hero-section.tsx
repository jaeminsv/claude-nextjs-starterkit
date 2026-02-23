import { Rocket, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

// Hero section - the first thing users see on the landing page
// Uses gradient text for visual impact and two CTA buttons
export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      {/* Subtle gradient background decoration */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Main heading with gradient text effect */}
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          Build Modern Web Apps{" "}
          <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-violet-400 dark:to-fuchsia-400">
            With Next.js 15
          </span>
          <br />
          <span className="bg-gradient-to-r from-fuchsia-600 via-pink-600 to-orange-500 bg-clip-text text-transparent dark:from-fuchsia-400 dark:via-pink-400 dark:to-orange-400">
            & TailwindCSS v4
          </span>
        </h1>

        {/* Subtitle describing the starter kit */}
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
          A production-ready starter kit with TypeScript, shadcn/ui, dark mode,
          and everything you need to ship faster.
        </p>

        {/* Call-to-action buttons */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          {/* Primary CTA - navigates to Get Started section */}
          <Button size="lg" className="gap-2" asChild>
            <a href="#cta">
              <Rocket className="h-4 w-4" />
              Get Started
            </a>
          </Button>

          {/* Secondary CTA - links to GitHub */}
          <Button size="lg" variant="outline" className="gap-2" asChild>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
