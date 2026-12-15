import * as Icons from "lucide-react";
import { site, services } from "@/lib/config";
import { supabase, Project } from "@/lib/supabase";
export const revalidate = 30;

export default async function Home() {
  const { data } = await supabase.from("projects").select("*").eq("published", true).order("created_at", { ascending: false });
  const projects = (data || []) as Project[];
  const Ico = (n: string) => { const C = (Icons as any)[n] || Icons.Circle; return <C size={24} />; };
  return (<>
    <header className="nav"><div className="wrap bar">
      <a href="#top" className="logo"><b className="mark">HH</b>Huzaifa Hidayat</a>
      <nav><a href="#services">Services</a><a href="#projects">Projects</a><a href="#contact">Contact</a></nav>
      <a className="btn sm" href="#contact">Hire me</a></div></header>
    <main id="top">
      <section className="hero"><div className="wrap heroGrid">
        <div>
          <p className="kicker">{site.title}</p>
          <h1>Accurate quantities. Clear BOQs. Projects that finish on time.</h1>
          <p className="lead">I'm {site.name}, a planning engineer. I measure quantities from your drawings, prepare priced bills of quantities, build Primavera P6 schedules and design Excel invoices, receipts and quotations that fill themselves in.</p>
          <div className="row"><a className="btn" href="#projects">View projects</a><a className="btn ghost" href={site.cv} download>Download CV</a></div>
        </div>
        <aside className="sheet" aria-label="Quantity takeoff from a floor plan">
          <div className="sheetHead"><b>Quantity takeoff – Ground floor</b><span>Rev 01</span></div>
          <svg viewBox="0 0 400 240" role="img" aria-label="Floor plan with measured areas">
            <line x1="20" y1="14" x2="380" y2="14" stroke="#4aa3ff" strokeWidth="1.5"/>
            <line x1="20" y1="8" x2="20" y2="20" stroke="#4aa3ff" strokeWidth="1.5"/><line x1="380" y1="8" x2="380" y2="20" stroke="#4aa3ff" strokeWidth="1.5"/>
            <text x="200" y="11" fill="#93a4cc" fontSize="10" textAnchor="middle" style={{background:"#0d1a3b"}}>14.40 m</text>
            <rect x="20" y="30" width="150" height="120" fill="#2d7cff" fillOpacity=".35"/>
            <rect x="170" y="30" width="210" height="90" fill="#22c55e" fillOpacity=".3"/>
            <rect x="170" y="120" width="210" height="100" fill="#f59e0b" fillOpacity=".3"/>
            <rect x="20" y="150" width="150" height="70" fill="#a78bfa" fillOpacity=".3"/>
            <path d="M20 150H170M170 30V220M170 120H380" stroke="#93a4cc" strokeWidth="3" fill="none"/>
            <rect x="20" y="30" width="360" height="190" fill="none" stroke="#e8eefc" strokeWidth="4"/>
            <rect className="trace" x="20" y="30" width="150" height="120" fill="none" stroke="#4aa3ff" strokeWidth="2.5" strokeDasharray="540" strokeLinejoin="round"/>
            <g fill="#e8eefc" fontSize="12" textAnchor="middle"><text x="95" y="95">Living 28.40 m²</text><text x="275" y="80">Kitchen 16.80 m²</text><text x="275" y="175">Bedroom 22.50 m²</text><text x="95" y="190">Bath 9.10 m²</text></g>
          </svg>
          {[["Floor finish","m²","76.80"],["Wall plaster","m²","214.50"],["Skirting","m","58.20"]].map(r=>
            <div className="line" key={r[0]}><span>{r[0]}</span><span>{r[1]}</span><span>{r[2]}</span></div>)}
          <div className="sheetFoot"><span>Prepared by</span><b>H. Hidayat</b></div>
        </aside>
      </div></section>

      <section id="services" className="sec"><div className="wrap">
        <h2>What I do</h2><p className="sub">Seven services, from site quantities to the paperwork your business sends every day.</p>
        <div className="grid">{services.map(s=><article className="card" key={s.t}><div className="ico">{Ico(s.icon)}</div><h3>{s.t}</h3><p>{s.d}</p></article>)}</div>
      </div></section>

      <section id="projects" className="sec alt"><div className="wrap">
        <h2>Selected projects</h2><p className="sub">Drawings, schedules and templates I have delivered.</p>
        {projects.length === 0 && <p className="empty">Projects will appear here once they are published from the admin dashboard.</p>}
        <div className="grid">{projects.map(p=>
          <article className="card proj" key={p.id}>
            {p.images?.[0] && <a href={p.images[0]} target="_blank" rel="noreferrer"><img src={p.images[0]} alt={p.title} loading="lazy" /></a>}
            <div className="pad">
              <span className="tag">{p.category}</span>
              <h3>{p.title}</h3>
              {p.completed_on && <small>Completed {new Date(p.completed_on).toLocaleDateString("en-GB",{month:"long",year:"numeric"})}</small>}
              <p>{p.description}</p>
              {p.images?.length > 1 && <div className="thumbs">{p.images.slice(1).map(u=><a key={u} href={u} target="_blank" rel="noreferrer"><img src={u} alt="" loading="lazy"/></a>)}</div>}
              {p.software?.length > 0 && <div className="chips">{p.software.map(s=><span key={s}>{s}</span>)}</div>}
              {p.pdfs?.map((u,i)=><a className="pdf" key={u} href={u} target="_blank" rel="noreferrer"><Icons.FileText size={16}/> PDF document {i+1}</a>)}
            </div></article>)}</div>
      </div></section>

      <section id="contact" className="sec"><div className="wrap">
        <h2>Let's work together</h2><p className="sub">Send me your drawings, a sample sheet or a rough idea and I'll reply with a plan and a price.</p>
        <div className="contact">
          <a className="card" href={`mailto:${site.email}`}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4aa3ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 7 9 6 9-6"/></svg><span>{site.email}</span></a>
          <a className="card" href={site.linkedin} target="_blank" rel="noreferrer"><svg width="28" height="28" viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/></svg><span>LinkedIn</span></a>
          <a className="card" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer"><svg width="28" height="28" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884zm8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg><span>WhatsApp</span></a>
          <a className="card" href={site.cv} download><Icons.Download size={28} color="#4aa3ff"/> <span>Download CV</span></a>
        </div></div></section>
    </main>
    <footer><div className="wrap foot"><span>© {new Date().getFullYear()} {site.name}</span><a href="/admin">Admin</a></div></footer>
  </>);
}
