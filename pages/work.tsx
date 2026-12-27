import { useState } from 'react';
import SiteShell from '../components/SiteShell';

// Add future portfolio entries here and assign one or more matching categories.
// A project appears whenever its category is selected.
const filters = [
  { id: 'all', label: 'ALL PROJECTS' },
  { id: 'branding', label: 'BRANDING' },
  { id: 'campaigns', label: 'CAMPAIGNS' },
  { id: 'web-design', label: 'WEBSITE DESIGN' },
  { id: 'ecommerce', label: 'E-COMMERCE' },
  { id: 'seo', label: 'SEO' },
  { id: 'graphic-design', label: 'GRAPHIC DESIGN' },
  { id: 'video-content', label: 'VIDEO & CONTENT' },
  { id: 'social-media', label: 'SOCIAL MEDIA' },
  { id: 'advertising', label: 'ADVERTISING' },
  { id: 'lead-generation', label: 'LEAD GENERATION' },
  { id: 'email-automation', label: 'EMAIL AUTOMATION' },
  { id: 'brand-applications', label: 'BRAND APPLICATIONS' },
];

const projects = [
  {
    title: "Danny's HairLuxe",
    type: 'Brand identity',
    categories: ['branding', 'graphic-design', 'brand-applications'],
    status: 'Ready to showcase',
    cls: 'navy',
    tag: 'BRAND SYSTEM / PRESENTATION',
    art: 'Beauty<br/>with<br/><em>intention.</em>',
    desc: 'A multi-page brand identity presentation exploring a polished, contemporary beauty brand system. Final public case study should use approved contact details and remove presentation placeholders.',
  },
  {
    title: 'CreativHands Campaigns',
    type: 'Educational content',
    categories: ['campaigns', 'graphic-design', 'social-media'],
    status: 'Ready to showcase',
    cls: 'gold',
    tag: 'EDUCATION / SOCIAL CAMPAIGN',
    art: 'Learn.<br/>Apply.<br/><em>Grow.</em>',
    desc: 'A collection of educational carousel content designed to make digital marketing concepts easier for business owners and creators to understand.',
  },
  {
    title: 'Orbit Clothings',
    type: 'Brand identity concept',
    categories: ['branding', 'graphic-design', 'brand-applications'],
    status: 'Concept demonstration',
    cls: 'cream',
    tag: 'CONCEPT / FASHION IDENTITY',
    art: 'Move in<br/>your own<br/><em>orbit.</em>',
    desc: 'A self-directed fashion brand identity exploration. Presented transparently as a concept demonstration, not commissioned client work.',
  },
  {
    title: 'CreativHands Promotional Assets',
    type: 'Promotional campaign',
    categories: ['campaigns', 'graphic-design', 'advertising', 'social-media'],
    status: 'Ready to showcase',
    cls: 'navy',
    tag: 'PROMOTION / CREATIVE ASSETS',
    art: 'Make your<br/>next move<br/><em>count.</em>',
    desc: 'Promotional design assets developed to communicate services, offers and brand messages with a consistent visual language.',
  },
  {
    title: 'Business Connect NG Video Advert',
    type: 'Video production',
    categories: ['video-content', 'social-media', 'advertising'],
    status: 'In progress',
    cls: 'gold',
    tag: 'MOTION / VIDEO STORY',
    art: 'A story<br/>in every<br/><em>frame.</em>',
    desc: 'A six-scene cinematic community advert currently in production. This project will be updated when the final video is complete.',
  },
];

export default function Work() {
  const [activeFilter, setActiveFilter] = useState('all');
  const visibleProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.categories.includes(activeFilter));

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
          <div className="filter-row" aria-label="Filter projects by service">
            {filters.map((filter) => (
              <button
                className={'filter-pill' + (activeFilter === filter.id ? ' selected' : '')}
                type="button"
                key={filter.id}
                aria-pressed={activeFilter === filter.id}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
                {filter.id === 'all' ? ' · ' + projects.length.toString().padStart(2, '0') : ''}
              </button>
            ))}
          </div>
          <div className="work-grid" aria-live="polite">
            {visibleProjects.map((project, i) => (
              <article className="work-card" key={project.title}>
                <div className={'work-visual ' + project.cls}>
                  <span className="visual-tag">PROJECT PREVIEW / {project.tag}</span>
                  <div className="visual-ring" />
                  <div
                    className="visual-type"
                    dangerouslySetInnerHTML={{ __html: project.art }}
                  />
                  <span className="visual-no">CH / {String(i + 1).padStart(2, '0')}</span>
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
            {visibleProjects.length === 0 && (
              <p className="work-empty">No projects in this category yet. New work will appear here as it is added.</p>
            )}
          </div>
          <div className="work-footnote">
            <strong>Portfolio transparency:</strong> Orbit Clothings is a
            concept demonstration. The Business Connect NG video advert is in
            progress. The Business Connect NG community feature now lives on the home page. The graphic panels above are editorial placeholders, not reproductions of final client artwork. Replace them with approved project images before using this page as a full visual case-study portfolio.
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
