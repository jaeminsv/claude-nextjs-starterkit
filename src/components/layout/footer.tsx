import { Sparkles } from "lucide-react";

// Footer is a server component - no interactivity needed
export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
        {/* Brand name with icon */}
        <div className="flex items-center gap-2 text-sm font-medium">
          <Sparkles className="h-4 w-4 text-primary" />
          <span>StarterKit</span>
        </div>

        {/* Tech stack links */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span>Built with</span>
          <a
            href="https://nextjs.org"
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:underline hover:text-foreground transition-colors"
          >
            Next.js 15
          </a>
          <span>&middot;</span>
          <a
            href="https://tailwindcss.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:underline hover:text-foreground transition-colors"
          >
            Tailwind CSS v4
          </a>
          <span>&middot;</span>
          <a
            href="https://ui.shadcn.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:underline hover:text-foreground transition-colors"
          >
            shadcn/ui
          </a>
        </div>

        {/* Copyright */}
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} StarterKit
        </p>
      </div>
    </footer>
  );
}
