import * as Icons from "lucide-react";
import { supabase, Project } from "@/lib/supabase";
export const revalidate = 30;
export const metadata = { title: "Projects | Huzaifa Hidayat", description: "Selected quantity estimation, BOQ, planning and Excel automation projects." };
export default async function Projects() {
  const { data } = await supabase.from("projects").select("*").eq("published", true).order("created_at", { ascending: false });
  const projects = (data || []) as Project[];
  return (<main>
    <section className="ph wrap"><p className="kicker">Projects</p><h1>Work that was built to be used.</h1></section>
    <div className="wrap" style={{ paddingBottom: 90 }}>
      {projects.length === 0 && <p className="empty">Projects will appear here once they are published from the admin dashboard.</p>}
      <div className="grid">{projects.map(p=>
          <article className="card proj rv" key={p.id}>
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
    </div>
  </main>);
}
