import {
  Zap,
  Palette,
  Shield,
  Smartphone,
  Moon,
  Blocks,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

// Each feature is defined as data, making it easy to add/remove features
const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Built on Next.js 15 with Turbopack for blazing fast development and optimal production performance.",
  },
  {
    icon: Palette,
    title: "Beautiful UI",
    description:
      "Pre-configured shadcn/ui components with TailwindCSS v4 for consistent, modern design.",
  },
  {
    icon: Shield,
    title: "Type Safe",
    description:
      "Full TypeScript support with strict mode enabled. Catch bugs before they reach production.",
  },
  {
    icon: Smartphone,
    title: "Responsive",
    description:
      "Mobile-first design that looks great on any device, from phones to wide monitors.",
  },
  {
    icon: Moon,
    title: "Dark Mode",
    description:
      "Built-in dark mode support with next-themes. Respects system preferences automatically.",
  },
  {
    icon: Blocks,
    title: "Component Ready",
    description:
      "Extensible component architecture with shadcn/ui. Add new components with a single CLI command.",
  },
];

// Features section - displays a 3x2 grid of feature cards
export function FeaturesSection() {
  return (
    <section id="features" className="py-20 sm:py-24 bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything You Need
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A carefully curated set of tools and conventions for modern web
            development.
          </p>
        </div>

        {/* Feature cards grid - 1 column on mobile, 2 on tablet, 3 on desktop */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="group transition-shadow hover:shadow-md"
            >
              <CardHeader>
                {/* Icon with hover animation */}
                <feature.icon className="mb-2 h-8 w-8 text-primary transition-transform group-hover:scale-110" />
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
