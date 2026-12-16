import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { site } from "@/lib/config";
import Wipe from "./Wipe";
import "./globals.css";
const inter = Inter({ subsets: ["latin"], variable: "--body" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--display" });
export const metadata: Metadata = {
  title: `${site.name} | ${site.title}`, description: site.description,
  openGraph: { title: site.name, description: site.description, type: "website" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={`${inter.variable} ${grotesk.variable}`}>
    <Wipe />
    <header className="nav"><div className="wrap bar">
      <a href="/" className="logo"><b className="mark">HH</b><span>Huzaifa Hidayat</span></a>
      <nav><a href="/services">Services</a><a href="/projects">Projects</a><a href="/contact">Contact</a></nav>
      <a className="btn sm" href="/contact">Hire me</a></div></header>
    {children}
    <footer><div className="wrap foot"><span>© {new Date().getFullYear()} {site.name}</span><a href="/admin">Admin</a></div></footer>
  </body></html>;
}
