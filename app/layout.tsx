import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { site } from "@/lib/config";
import "./globals.css";
const inter = Inter({ subsets: ["latin"], variable: "--body" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--display" });
export const metadata: Metadata = {
  title: `${site.name} | ${site.title}`, description: site.description,
  openGraph: { title: site.name, description: site.description, type: "website" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={`${inter.variable} ${grotesk.variable}`}>{children}</body></html>;
}
