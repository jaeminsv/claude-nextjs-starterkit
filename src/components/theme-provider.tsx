"use client";

// ThemeProvider wraps next-themes to enable dark/light mode toggling.
// This must be a client component because it uses React context internally.
import { ThemeProvider as NextThemesProvider } from "next-themes";

// Re-export ThemeProvider with the same props interface as next-themes
export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
