"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
export default function Wipe() {
  const router = useRouter(); const path = usePathname();
  const [s, setS] = useState<"idle" | "in" | "out">("idle");
  useEffect(() => {
    setS(p => (p === "in" ? "out" : p));
    const t = setTimeout(() => setS("idle"), 900);
    return () => clearTimeout(t);
  }, [path]);
  useEffect(() => {
    const h = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      const href = a?.getAttribute("href");
      if (!a || !href || !href.startsWith("/") || href === path || a.target || a.hasAttribute("download") || /\.[a-z0-9]+$/i.test(href) || e.metaKey || e.ctrlKey) return;
      e.preventDefault(); setS("in");
      setTimeout(() => router.push(href), 600);
    };
    document.addEventListener("click", h, true);
    return () => document.removeEventListener("click", h, true);
  }, [path, router]);
  return <div className={`wipe ${s}`} aria-hidden="true"><i /><i /><i /><i /></div>;
}
