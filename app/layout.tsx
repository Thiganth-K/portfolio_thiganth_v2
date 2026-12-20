import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thiganth K — Full Stack Developer & AI/DS",
  description:
    "Portfolio of Thiganth K — Full Stack Developer & B.Tech AI & Data Science student at Sona College of Technology.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* DESIGN-SLOT: Attach custom display/editorial font variables and global grid/noise overlays here. */}
      <body className="min-h-screen bg-black text-neutral-100 selection:bg-violet-500/30 selection:text-violet-200">
        {children}
      </body>
    </html>
  );
}
