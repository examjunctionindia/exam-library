import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EXAM LIBRARY",
  description: "Your study space, organized.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}