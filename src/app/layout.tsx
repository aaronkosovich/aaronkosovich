// app/layout.tsx

import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import ThemeToggle from "../app/components/ThemeToggle";
import Navbar from "../app/components/Navbar";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aaron Kosovich",
  description: "The personal website of Aaron Kosovich.",
};

const homeLink = "./"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="theme-light">
      <head>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-text transition-colors duration-300`}
      >
        {/* Header */}
        <header className="flex justify-between items-center p-4 bg-gray-900 text-white">
          <Navbar />
        </header>

        
        {/* Main Content */}
        <main className="flex-1 container mx-auto px-4 py-8">
          {/* Theme Toggle */}
          {/* <ThemeToggle /> */}

          {children}
        </main>

        {/* Footer */}
        <footer className="bg-gray-800 text-white py-4">
          <div className="container mx-auto text-center">
            <ThemeToggle /> {/* Not appearing */}
            <p>
            <a href={homeLink} className="text-blue-500 underline">
            Home
            </a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
