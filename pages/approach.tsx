import SiteShell from '../components/SiteShell';

const steps = [
  ['01 / DISCOVER', 'Listen before we create', 'We begin with a conversation about your business, audience, goals and current challenges. We ask questions, review what already exists and clarify what success should look like.'],
  ['02 / STRATEGY', 'Find the right direction', 'We turn the brief into a focused plan: the message, creative direction, deliverables, priorities and practical scope. You understand what we are making and why.'],
  ['03 / CREATE', 'Bring the idea to life', 'We develop the agreed work with care and consistency, sharing progress at meaningful checkpoints so feedback can shape the result without losing direction.'],
  ['04 / REFINE & DELIVER', 'Make it ready to work', 'We review details, make agreed refinements and prepare the final assets or digital experience for handover and launch.'],
];

export default function Approach() {
  return (
    <SiteShell active="Approach">
      <main id="main-content">
        <section className="page-hero">
          <div className="section-wrap">
            <p className="eyebrow">04 / HOW WE WORK</p>
            <h1>Good work starts<br /><em>with clear thinking.</em></h1>
            <p>A collaborative, considered process that connects your business goals to creative work with a clear purpose.</p>
          </div>
        </section>

        <section className="section-wrap page-content approach-content">
          <div className="about-grid approach-intro">
            <div className="about-statement">Thoughtful process.<br /><em>Purposeful outcomes.</em></div>
            <div className="about-copy">
              <p>We do not believe in creative work for decoration alone. Every project should have a reason, a defined audience and a role in the bigger picture of your business.</p>
              <p>That is why we make room for questions, shared decisions and clear expectations before production begins. The process stays practical, transparent and collaborative.</p>
            </div>
          </div>

          <div className="process-grid approach-steps">
            {steps.map(([label, title, desc]) => (
              <article className="process-card" key={label}>
                <span>{label}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="feature-band approach-promise">
          <div className="section-wrap feature-inner">
            <div>
              <p className="eyebrow">THE CREATIVHANDS STANDARD</p>
              <h2>Clarity in the plan.<br /><em>Care in the details.</em></h2>
            </div>
            <p>We value honest communication, considered creative decisions and work that is useful beyond the moment it is delivered.</p>
            <a className="button button-outline" href="/creativhands-website-preview/contact/">Start a conversation <span>↗</span></a>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
