import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

// Load Geist font family - Sans for body text, Mono for code blocks
// The "variable" option creates a CSS custom property we can reference in Tailwind
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Metadata for SEO - appears in browser tab and search results
export const metadata: Metadata = {
  title: "Next.js StarterKit",
  description:
    "A production-ready starter kit built with Next.js 15, TypeScript, TailwindCSS v4, and shadcn/ui.",
};

// Root layout wraps every page in the application.
// It provides: fonts, theme support, header, and footer.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning prevents React warnings caused by next-themes
    // injecting the "class" attribute on <html> before hydration
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* ThemeProvider enables dark/light mode across the entire app */}
        {/* attribute="class" adds/removes the "dark" class on <html> */}
        {/* defaultTheme="system" follows the user's OS preference */}
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* Sticky header with navigation */}
          <Header />

          {/* Main content area - flex-1 ensures it fills available space */}
          <main className="min-h-[calc(100vh-4rem)]">{children}</main>

          {/* Footer at the bottom */}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
