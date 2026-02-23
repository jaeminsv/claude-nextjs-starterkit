"use client";

import { useState } from "react";
import { Star, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

// CTA (Call To Action) section - encourages users to start using the starter kit
// This is a client component because it has interactive copy-to-clipboard functionality
export function CtaSection() {
  // Track whether the copy button was clicked (shows checkmark briefly)
  const [copied, setCopied] = useState(false);

  // The CLI command users can copy to create their own project
  const command = "npx create-next-app@latest --typescript --tailwind --app";

  // Copy the command to clipboard and show feedback
  const handleCopy = async () => {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    // Reset the copied state after 2 seconds
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="cta" className="py-20 sm:py-24 bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Section heading */}
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Ready to Build?
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Get started in seconds with a single command.
        </p>

        {/* Code block with copy button */}
        <div className="mx-auto mt-8 flex max-w-lg items-center justify-between gap-2 rounded-lg border bg-card px-4 py-3 font-mono text-sm">
          {/* Dollar sign prompt + command */}
          <code className="truncate text-left">
            <span className="text-muted-foreground">$ </span>
            {command}
          </code>

          {/* Copy button - toggles between Copy and Check icons */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleCopy}
            aria-label="Copy command"
            className="shrink-0"
          >
            {copied ? (
              <Check className="h-4 w-4 text-green-500" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </Button>
        </div>

        {/* GitHub star button */}
        <div className="mt-8">
          <Button size="lg" className="gap-2" asChild>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Star className="h-4 w-4" />
              Star on GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
