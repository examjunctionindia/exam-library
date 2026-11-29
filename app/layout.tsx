import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EXAM LIBRARY",
  description: "Your study space, organized.",\n  icons: { icon: "/exam-library/exam-library-logo.svg", shortcut: "/exam-library/exam-library-logo.svg", apple: "/exam-library/exam-library-logo.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}