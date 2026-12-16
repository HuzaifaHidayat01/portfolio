"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
export default function Reveal() {
  const p = usePathname();
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } }), { threshold: 0.12 });
    const t = setTimeout(() => document.querySelectorAll(".rv").forEach(el => io.observe(el)), 60);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [p]);
  return null;
}
