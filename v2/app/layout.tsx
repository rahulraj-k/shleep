import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Shleep — Make room for better sleep", description: "A thoughtful space to understand your sleep and build a routine that fits real life." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
