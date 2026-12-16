import { site } from "@/lib/config";
export default function Home() {
  return (<main>
    <section className="hero2">
      <svg className="art" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#050505"/><stop offset=".62" stopColor="#141414"/><stop offset="1" stopColor="#26231e"/></linearGradient>
    <linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbf5e6"/><stop offset="1" stopColor="#bfb8a6"/></linearGradient>
    <filter id="bl"><feGaussianBlur stdDeviation="14"/></filter>
  </defs>
  <rect width="1600" height="900" fill="url(#sky)"/>
  <g fill="none" stroke="#e9e4d8" strokeLinecap="round">
    {Array.from({ length: 16 }, (_, i) => <path className="flow" key={i} style={{ animationDelay: `${i * 0.09}s` }} d={`M-60 ${110 + i * 15} C 380 ${10 + i * 32}, 820 ${270 - i * 7}, 1660 ${50 + i * 24}`} strokeWidth={1 + (i % 3) * 0.7} opacity={0.16 + i * 0.035} />)}
  </g>
  <rect y="640" width="1600" height="260" fill="#04060b"/>
  <g transform="translate(388 128) scale(.8)">
  <g fill="#0c0c0c" stroke="#3a3a38" strokeWidth="2"><rect x="620" y="380" width="700" height="130"/><rect x="520" y="510" width="900" height="130"/></g>
  <g fill="#1b1b1a"><rect x="600" y="372" width="740" height="9"/><rect x="500" y="503" width="940" height="9"/></g>
  <g id="win" fill="url(#gl)"><rect x="650" y="402" width="300" height="88"/><rect x="990" y="402" width="300" height="88"/><rect x="550" y="535" width="250" height="88"/><rect x="830" y="535" width="250" height="88"/><rect x="1110" y="535" width="280" height="88"/></g>
  <g filter="url(#bl)" opacity=".7" fill="url(#gl)"><rect x="650" y="402" width="640" height="88"/><rect x="550" y="535" width="840" height="88"/></g>
  </g>
  <g fill="#03050a"><circle cx="340" cy="590" r="150"/><circle cx="1500" cy="580" r="170"/><circle cx="170" cy="640" r="120"/></g>
  <g transform="translate(388 128) scale(.8)" stroke="#e9e4d8" strokeWidth="2">{[0, 1, 2, 3, 4, 5].map(i => <line key={i} x1={560 + i * 30} x2={1380 - i * 30} y1={662 + i * 16} y2={662 + i * 16} opacity={0.3 - i * 0.045} />)}</g>
</svg>
      <div className="wrap hcopy">
        <h1><span className="l1">Accurate Quantity</span><span className="l2">Clear BOQs, Project Planning and Schedule</span><span className="l3">Projects that finish on time.</span></h1>
        <p className="kicker">{site.title}</p>
        <p className="lead">I'm {site.name}, a planning engineer. I measure quantities from your drawings, prepare priced bills of quantities, build Primavera P6 schedules and design Excel invoices, receipts and quotations that fill themselves in.</p>
        <div className="row"><a className="btn" href="/projects">View projects</a><a className="btn ghost" href={site.cv} download>Download CV</a></div>
      </div>
    </section>
    <div className="marq" aria-hidden="true"><div>{[0, 1].map(k => <span key={k}>Quantity Estimation · BOQ Preparation · Primavera P6 · Excel Automation · Invoice Design · Receipt Design · Quotation Design · </span>)}</div></div>
    <section className="panels">
      <a href="/services" className="panel rv"><h2>What I do</h2><p>Seven services, from site takeoffs to business invoices.</p><b className="arr">→</b></a>
      <a href="/projects" className="panel rv"><h2>My projects</h2><p>Drawings, schedules and templates I have delivered.</p><b className="arr">→</b></a>
      <a href="/contact" className="panel rv"><h2>Let's talk</h2><p>Send your drawings and get a plan and a price.</p><b className="arr">→</b></a>
    </section>
  </main>);
}
