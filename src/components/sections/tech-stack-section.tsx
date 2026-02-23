import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

// List of technologies used in this starter kit
// Each item has a name and a URL for reference
const techStack = [
  { name: "Next.js 15", href: "https://nextjs.org" },
  { name: "React 19", href: "https://react.dev" },
  { name: "TypeScript", href: "https://typescriptlang.org" },
  { name: "TailwindCSS v4", href: "https://tailwindcss.com" },
  { name: "shadcn/ui", href: "https://ui.shadcn.com" },
  { name: "Lucide Icons", href: "https://lucide.dev" },
  { name: "next-themes", href: "https://github.com/pacocoursey/next-themes" },
  { name: "Turbopack", href: "https://turbo.build/pack" },
];

// Tech Stack section - displays all technologies as badges
export function TechStackSection() {
  return (
    <section id="tech-stack" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Tech Stack
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Built with the latest and greatest technologies.
          </p>
        </div>

        <Separator className="mx-auto mt-8 max-w-xs" />

        {/* Badge list - wraps naturally on smaller screens */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {techStack.map((tech) => (
            <a
              key={tech.name}
              href={tech.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Badge
                variant="secondary"
                className="cursor-pointer px-4 py-1.5 text-sm transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                {tech.name}
              </Badge>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
