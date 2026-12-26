import SiteShell from '../components/SiteShell';

const projects = [
  {
    title: "Danny's HairLuxe",
    type: 'Brand identity',
    status: 'Ready to showcase',
    cls: 'navy',
    tag: 'BRAND SYSTEM / PRESENTATION',
    art: 'Beauty<br/>with<br/><em>intention.</em>',
    desc: 'A multi-page brand identity presentation exploring a polished, contemporary beauty brand system. Final public case study should use approved contact details and remove presentation placeholders.',
  },
  {
    title: 'CreativHands Campaigns',
    type: 'Educational content',
    status: 'Ready to showcase',
    cls: 'gold',
    tag: 'EDUCATION / SOCIAL CAMPAIGN',
    art: 'Learn.<br/>Apply.<br/><em>Grow.</em>',
    desc: 'A collection of educational carousel content designed to make digital marketing concepts easier for business owners and creators to understand.',
  },
  {
    title: 'Business Connect NG',
    type: 'Community branding',
    status: 'Ready to showcase',
    cls: 'blue',
    tag: 'COMMUNITY / BRAND STORY',
    art: 'Connect.<br/>Collaborate.<br/><em>Grow.</em>',
    desc: 'Community identity and social campaign assets created to bring entrepreneurs, freelancers and professionals into one business network.',
  },
  {
    title: 'Orbit Clothings',
    type: 'Brand identity concept',
    status: 'Concept demonstration',
    cls: 'cream',
    tag: 'CONCEPT / FASHION IDENTITY',
    art: 'Move in<br/>your own<br/><em>orbit.</em>',
    desc: 'A self-directed fashion brand identity exploration. Presented transparently as a concept demonstration, not commissioned client work.',
  },
  {
    title: 'CreativHands Promotional Assets',
    type: 'Promotional campaign',
    status: 'Ready to showcase',
    cls: 'navy',
    tag: 'PROMOTION / CREATIVE ASSETS',
    art: 'Make your<br/>next move<br/><em>count.</em>',
    desc: 'Promotional design assets developed to communicate services, offers and brand messages with a consistent visual language.',
  },
  {
    title: 'Business Connect NG Video Advert',
    type: 'Video production',
    status: 'In progress',
    cls: 'gold',
    tag: 'MOTION / VIDEO STORY',
    art: 'A story<br/>in every<br/><em>frame.</em>',
    desc: 'A six-scene cinematic community advert currently in production. This project will be updated when the final video is complete.',
  },
];

export default function Work() {
  return (
    <SiteShell active="Our Work">
      <main id="main-content">
        <section className="page-hero">
          <div className="section-wrap">
            <p className="eyebrow">02 / SELECTED WORK</p>
            <h1>
              Ideas made
              <br />
              <em>visible.</em>
            </h1>
            <p>
              A selection of brand identity, campaign design and digital
              storytelling. These editorial previews introduce each project. Actual
              campaign artwork and case-study imagery will be added as approved. Each project is labelled clearly so you can see what
              is complete, conceptual or still in production.
            </p>
          </div>
        </section>
        <section className="section-wrap page-content">
          <div className="filter-row">
            <span className="filter-pill selected">ALL PROJECTS · 06</span>
            <span className="filter-pill">BRANDING</span>
            <span className="filter-pill">CAMPAIGNS</span>
            <span className="filter-pill">VIDEO</span>
          </div>
          <div className="work-grid">
            {projects.map((project, i) => (
              <article className="work-card" key={project.title}>
                <div className={'work-visual ' + project.cls}>
                  <span className="visual-tag">PROJECT PREVIEW / {project.tag}</span>
                  <div className="visual-ring" />
                  <div
                    className="visual-type"
                    dangerouslySetInnerHTML={{ __html: project.art }}
                  />
                  <span className="visual-no">CH / 0{i + 1}</span>
                </div>
                <div className="work-meta">
                  <h3>{project.title}</h3>
                  <span
                    className={
                      'status ' +
                      (project.status === 'Concept demonstration'
                        ? 'concept'
                        : project.status === 'In progress'
                          ? 'progress'
                          : '')
                    }
                  >
                    {project.status}
                  </span>
                </div>
                <p className="work-desc">{project.desc}</p>
              </article>
            ))}
          </div>
          <div className="work-footnote">
            <strong>Portfolio transparency:</strong> Orbit Clothings is a
            concept demonstration. The Business Connect NG video advert is in
            progress. The graphic panels above are editorial placeholders, not reproductions of final client artwork. Replace them with approved project images before using this page as a full visual case-study portfolio.
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
