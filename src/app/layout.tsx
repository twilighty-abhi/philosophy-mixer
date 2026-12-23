import type { Metadata } from "next";
import localFont from "next/font/local";
import { ProgressError, ProgressProvider } from "@/components/progress";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

// The font files live in ./fonts (SIL Open Font License, see the OFL-*.txt files
// there), so the app builds and runs, in dev and production, with no internet.
const geistSans = localFont({
  src: "./fonts/Geist-Variable.ttf",
  weight: "100 900",
  variable: "--font-geist-sans",
});
const geistMono = localFont({
  src: "./fonts/GeistMono-Variable.ttf",
  weight: "100 900",
  variable: "--font-geist-mono",
});
const reading = localFont({
  src: "./fonts/SourceSerif4-Variable.ttf",
  weight: "200 900",
  variable: "--font-reading",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  title: { default: "Mindworks", template: "%s · Mindworks" },
  description: "A personal course on psychology and philosophy of mind.",
};

// Runs before first paint so the saved theme applies without a flash.
const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("theme");var d=t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.dataset.theme=d?"dark":"light"}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${reading.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-foreground focus:px-3 focus:py-2 focus:text-sm focus:text-background"
        >
          Skip to content
        </a>
        <ProgressProvider>
          <SiteHeader />
          <ProgressError />
          <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-5 py-10">
            {children}
          </main>
          <footer className="border-t border-line">
            <p className="mx-auto w-full max-w-6xl px-5 py-5 text-xs text-muted">
              Mindworks is a personal course. It is educational material, not medical or psychological advice.
            </p>
          </footer>
        </ProgressProvider>
      </body>
    </html>
  );
}
