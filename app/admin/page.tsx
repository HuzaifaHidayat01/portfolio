"use client";
import { useEffect, useState } from "react";
import { supabase, BUCKET, Project } from "@/lib/supabase";
import { categories } from "@/lib/config";

const empty = { title: "", category: categories[0], description: "", software: "", completed_on: "", published: false };
const clean = (n: string) => `${crypto.randomUUID()}-${n.replace(/[^\w.-]/g, "_")}`;

export default function Admin() {
  const [session, setSession] = useState<any>(null);
  const [ready, setReady] = useState(false);
  const [email, setEmail] = useState(""); const [pw, setPw] = useState("");
  const [list, setList] = useState<Project[]>([]);
  const [f, setF] = useState<any>(empty);
  const [editId, setEditId] = useState<string | null>(null);
  const [images, setImages] = useState<string[]>([]); const [pdfs, setPdfs] = useState<string[]>([]);
  const [newImgs, setNewImgs] = useState<File[]>([]); const [newPdfs, setNewPdfs] = useState<File[]>([]);
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true); });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);
  useEffect(() => { if (session) load(); }, [session]);

  async function load() {
    const { data } = await supabase.from("projects").select("*").order("created_at", { ascending: false });
    setList((data || []) as Project[]);
  }
  async function login(e: React.FormEvent) {
    e.preventDefault(); setMsg("");
    const { error } = await supabase.auth.signInWithPassword({ email, password: pw });
    if (error) setMsg("Login failed: " + error.message);
  }
  async function upload(files: File[]) {
    const urls: string[] = [];
    for (const file of files) {
      const path = clean(file.name);
      const { error } = await supabase.storage.from(BUCKET).upload(path, file);
      if (error) throw error;
      urls.push(supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl);
    }
    return urls;
  }
  async function save(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMsg("");
    try {
      const imgs = [...images, ...(await upload(newImgs))];
      const docs = [...pdfs, ...(await upload(newPdfs))];
      const row = {
        title: f.title, category: f.category, description: f.description, published: f.published,
        software: f.software.split(",").map((s: string) => s.trim()).filter(Boolean),
        completed_on: f.completed_on || null, images: imgs, pdfs: docs,
      };
      const { error } = editId ? await supabase.from("projects").update(row).eq("id", editId)
                               : await supabase.from("projects").insert(row);
      if (error) throw error;
      reset(); await load(); setMsg("Saved.");
    } catch (err: any) { setMsg("Could not save: " + err.message); }
    setBusy(false);
  }
  function reset() { setF(empty); setEditId(null); setImages([]); setPdfs([]); setNewImgs([]); setNewPdfs([]); }
  function edit(p: Project) {
    setEditId(p.id); setImages(p.images || []); setPdfs(p.pdfs || []); setNewImgs([]); setNewPdfs([]);
    setF({ title: p.title, category: p.category, description: p.description, software: (p.software || []).join(", "), completed_on: p.completed_on || "", published: p.published });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  async function remove(p: Project) {
    if (!confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    const { error } = await supabase.from("projects").delete().eq("id", p.id);
    setMsg(error ? "Could not delete: " + error.message : "Deleted."); load();
  }
  async function toggle(p: Project) {
    await supabase.from("projects").update({ published: !p.published }).eq("id", p.id); load();
  }

  if (!ready) return <div className="adm"><p>Loading…</p></div>;
  if (!session) return (
    <div className="adm login"><form onSubmit={login} className="panel">
      <h1>Admin sign in</h1>
      <label>Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label>
      <label>Password<input type="password" value={pw} onChange={e => setPw(e.target.value)} required /></label>
      <button className="btn">Sign in</button>{msg && <p className="err">{msg}</p>}
      <a href="/">Back to website</a></form></div>);

  const Files = ({ items, set }: { items: string[]; set: (v: string[]) => void }) => (
    <div className="chips">{items.map(u => <span key={u}>{decodeURIComponent(u.split("/").pop()!.slice(37))}
      <button type="button" onClick={() => set(items.filter(x => x !== u))}>×</button></span>)}</div>);

  return (
    <div className="adm"><div className="wrap">
      <div className="admTop"><h1>Portfolio dashboard</h1>
        <div><a href="/" className="btn ghost sm">View site</a> <button className="btn sm" onClick={() => supabase.auth.signOut()}>Sign out</button></div></div>
      {msg && <p className="note">{msg}</p>}
      <form onSubmit={save} className="panel">
        <h2>{editId ? "Edit project" : "Add project"}</h2>
        <label>Title<input value={f.title} onChange={e => setF({ ...f, title: e.target.value })} required /></label>
        <div className="two">
          <label>Category<select value={f.category} onChange={e => setF({ ...f, category: e.target.value })}>{categories.map(c => <option key={c}>{c}</option>)}</select></label>
          <label>Completion date (optional)<input type="date" value={f.completed_on} onChange={e => setF({ ...f, completed_on: e.target.value })} /></label>
        </div>
        <label>Description<textarea rows={5} value={f.description} onChange={e => setF({ ...f, description: e.target.value })} /></label>
        <label>Software and tools (separate with commas)<input placeholder="Primavera P6, Excel, VBA" value={f.software} onChange={e => setF({ ...f, software: e.target.value })} /></label>
        <label>Images (you can pick several)<input type="file" accept="image/*" multiple onChange={e => setNewImgs(Array.from(e.target.files || []))} /></label>
        {images.length > 0 && <><small>Current images (click × to remove)</small><Files items={images} set={setImages} /></>}
        <label>PDF documents<input type="file" accept="application/pdf" multiple onChange={e => setNewPdfs(Array.from(e.target.files || []))} /></label>
        {pdfs.length > 0 && <><small>Current PDFs (click × to remove)</small><Files items={pdfs} set={setPdfs} /></>}
        <label className="check"><input type="checkbox" checked={f.published} onChange={e => setF({ ...f, published: e.target.checked })} /> Publish on website</label>
        <div className="row"><button className="btn" disabled={busy}>{busy ? "Saving…" : editId ? "Save changes" : "Add project"}</button>
          {editId && <button type="button" className="btn ghost" onClick={reset}>Cancel</button>}</div>
      </form>
      <h2>All projects ({list.length})</h2>
      {list.length === 0 && <p className="empty">No projects yet. Add your first one above.</p>}
      {list.map(p => <div className="item" key={p.id}>
        <div><b>{p.title}</b><small>{p.category} · {p.published ? "Published" : "Draft"}</small></div>
        <div className="row"><button className="btn ghost sm" onClick={() => toggle(p)}>{p.published ? "Unpublish" : "Publish"}</button>
          <button className="btn ghost sm" onClick={() => edit(p)}>Edit</button>
          <button className="btn danger sm" onClick={() => remove(p)}>Delete</button></div></div>)}
    </div></div>);
}
