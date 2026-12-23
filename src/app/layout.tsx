import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { ProgressError, ProgressProvider } from "@/components/progress";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Mindworks", template: "%s · Mindworks" },
  description: "A personal course on psychology and philosophy of mind.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <ProgressProvider>
          <header className="border-b border-line">
            <nav className="mx-auto flex w-full max-w-5xl flex-wrap items-center gap-x-5 gap-y-1 px-5 py-3 text-sm">
              <Link href="/" className="text-base font-semibold tracking-tight">
                Mindworks
              </Link>
              <Link href="/" className="text-muted hover:text-foreground">
                Course
              </Link>
              <Link href="/review" className="text-muted hover:text-foreground">
                Review
              </Link>
              <Link href="/labs" className="text-muted hover:text-foreground">
                Labs
              </Link>
              <Link href="/journal" className="text-muted hover:text-foreground">
                Journal
              </Link>
              <Link href="/library" className="text-muted hover:text-foreground">
                Library
              </Link>
              <Link href="/handbook" className="text-muted hover:text-foreground">
                Handbook
              </Link>
              <Link href="/glossary" className="text-muted hover:text-foreground">
                Glossary
              </Link>
              <Link href="/evidence" className="text-muted hover:text-foreground">
                Evidence
              </Link>
              <Link href="/progress" className="text-muted hover:text-foreground">
                Progress
              </Link>
              <Link href="/search" className="text-muted hover:text-foreground">
                Search
              </Link>
            </nav>
          </header>
          <ProgressError />
          <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-8">{children}</main>
          <footer className="border-t border-line">
            <p className="mx-auto w-full max-w-5xl px-5 py-4 text-xs text-muted">
              Educational material, not medical or psychological advice.
            </p>
          </footer>
        </ProgressProvider>
      </body>
    </html>
  );
}
