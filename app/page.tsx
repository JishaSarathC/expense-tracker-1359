import { ArrowDown, ArrowUpRight, Leaf, Layers3 } from 'lucide-react'

const projectDetails = [
  { label: 'Project name', value: 'Expense Tracker' },
  { label: 'Overview', value: 'Developed an expense management to track expenses and balance.' },
  { label: 'Objective', value: 'Manage the Expenses and Wallet Balance' },
  { label: 'Technologies used', value: 'React.js, JavaScript, CSS3.' },
  { label: 'Key features', value: 'Add, Edit, Delete expenses, Real time balance update' },
  { label: 'Implementation', value: 'Done' },
]

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="detail-row">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

export default function Page() {
  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Project information home">
          <span className="brand-mark"><Leaf size={17} strokeWidth={2.2} /></span>
          <span>PROJECT NOTES</span>
        </a>
        <a className="top-link" href="#project-details">Explore the project <ArrowDown size={15} /></a>
      </header>

      <section className="hero" id="top" aria-labelledby="page-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> PROJECT PORTFOLIO</p>
          <h1 id="page-title">A closer look at<br /><span>the work.</span></h1>
          <p className="hero-description">A place to understand the idea, the intent, and the details behind a project.</p>
          <a className="primary-link" href="#project-details">Discover the project <ArrowDown size={16} /></a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-center"><Layers3 size={42} strokeWidth={1.4} /></div>
          <span className="art-caption">IDEA <i>→</i> IMPACT</span>
          <span className="art-index">01 / PROJECT</span>
          <span className="art-spark spark-one">✳</span><span className="art-spark spark-two">✳</span>
        </div>
        <div className="hero-foot"><span>MADE BY JISHA SARATH</span><span>PROJECT OVERVIEW&nbsp; — &nbsp;01</span></div>
      </section>

      <section className="content-section" id="project-details" aria-labelledby="details-title">
        <div className="section-heading">
          <div><p className="eyebrow">THE ESSENTIALS</p><h2 id="details-title">Project <span>details</span></h2></div>
          <p className="section-note">Everything you need to know,<br />all in one place.</p>
        </div>
        <div className="details-card">
          <div className="card-heading"><span>PROJECT PROFILE</span><span className="status"><i /> INFORMATION NEEDED</span></div>
          <dl className="details-grid">
            {projectDetails.map((detail) => <DetailRow key={detail.label} {...detail} />)}
          </dl>
          <div className="why-card">
            <span className="why-icon"><Leaf size={19} /></span>
            <div><p className="eyebrow">WHY IT MATTERS</p><p className="why-copy">Project impact details have not been provided yet.</p></div>
          </div>
          <div className="links-row">
            <span className="links-label">EXPLORE FURTHER</span>
            <span className="unavailable-link">GitHub link not provided <ArrowUpRight size={14} /></span>
            <span className="unavailable-link">Live demo link not provided <ArrowUpRight size={14} /></span>
          </div>
        </div>
      </section>

      <footer className="footer"><a className="brand" href="#top"><span className="brand-mark"><Leaf size={15} /></span><span>PROJECT NOTES</span></a><span>CREATED BY <strong>JISHA SARATH</strong></span><a href="#top" className="back-top">BACK TO TOP ↑</a></footer>
    </main>
  )
}
