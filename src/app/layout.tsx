import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aditya Kaldhone — Software Engineer & AI/Cybersecurity Student",
  description:
    "Portfolio of Aditya Kaldhone, a Computer Science Engineering (Cybersecurity) student building AI-powered applications, RAG systems, and full-stack software.",
  keywords: [
    "Aditya Kaldhone",
    "Software Engineer",
    "AI Engineering",
    "RAG Systems",
    "Cybersecurity",
    "Full-Stack Developer",
    "Portfolio",
  ],
  authors: [{ name: "Aditya Kaldhone" }],
  openGraph: {
    title: "Aditya Kaldhone — Software Engineer & AI/Cybersecurity Student",
    description:
      "Building intelligent systems and meaningful software across AI Engineering, RAG architectures, Cybersecurity, and Full-Stack Development.",
    type: "website",
    locale: "en_US",
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-fg antialiased">
        {children}
      </body>
    </html>
  );
}
