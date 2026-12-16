import * as Icons from "lucide-react";
import { services } from "@/lib/config";
export const metadata = { title: "Services | Huzaifa Hidayat", description: "Quantity estimation, BOQ preparation, Primavera P6 planning, Excel automation, invoice, receipt and quotation design." };
export default function Services() {
  return (<main>
    <section className="ph wrap"><p className="kicker">Services</p><h1>Seven ways I save you time and money.</h1></section>
    <div className="blks">{services.map(s => { const C = (Icons as any)[s.icon] || Icons.Circle;
      return <article className="blk rv" key={s.t}><C size={42} strokeWidth={1.2} /><h2>{s.t}</h2><p>{s.d}</p></article>; })}</div>
  </main>);
}
