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
    title: 'Business Connect NG Community Branding',
    type: 'Community branding & social content',
    categories: ['branding', 'campaigns', 'graphic-design', 'social-media'],
    status: 'Completed',
    cls: 'cream',
    tag: 'COMMUNITY / BRAND COMMUNICATION',
    art: 'Connect.<br/>Share.<br/><em>Grow.</em>',
    desc: 'Community launch and communication assets, including an Instagram carousel, membership messaging and a growth-focused content direction for Business Connect NG.',
  },
  {
    title: 'CreativHands Seasonal Social Campaign',
    type: 'Seasonal social media campaign',
    categories: ['campaigns', 'graphic-design', 'social-media', 'advertising'],
    status: 'Completed',
    cls: 'gold',
    tag: 'SEASONAL / SOCIAL CREATIVE',
    art: 'Celebrate<br/>the moment.<br/><em>Stay seen.</em>',
    desc: 'Seasonal brand communications and social-first creative, including the CreativHands Christmas greeting and TikTok campaign content.',
  },
  {
    title: 'CreativHands Agency Portfolio Film',
    type: 'Agency showreel',
    categories: ['campaigns', 'video-content', 'advertising'],
    status: 'Production / completion to verify',
    cls: 'navy',
    tag: 'AGENCY / MOTION SHOWREEL',
    art: 'Ideas into<br/>visual<br/><em>impact.</em>',
    desc: 'A planned 20-second agency portfolio film bringing together an AI presenter and project showcase visuals. Listed as in production until the final export is confirmed.',
  },
  {
    title: 'CreativHands Website',
    type: 'Website design & digital presence',
    categories: ['web-design', 'branding', 'brand-applications'],
    status: 'In progress',
    cls: 'cream',
    tag: 'WEB / AGENCY EXPERIENCE',
    art: 'A digital<br/>home for<br/><em>creativity.</em>',
    desc: 'The CreativHands multi-page website experience, with dedicated service, work, approach, about and contact pages, built around the approved brand identity.',
  },
  {
    title: 'Ileya Properties Africa',
    type: 'Real estate SaaS / website concept',
    categories: ['web-design', 'brand-applications'],
    status: 'In progress',
    cls: 'gold',
    tag: 'DIGITAL PRODUCT / REAL ESTATE',
    art: 'Where Africa<br/>finds<br/><em>home.</em>',
    desc: 'An AI-assisted real estate marketing and operations platform concept, including realtor-facing workflows and a planned dashboard experience. Presented as an ongoing digital product project.',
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
            concept demonstration. Projects marked in progress or awaiting final
            production confirmation are labelled accordingly. The Business Connect NG
            community feature also appears on the home page. The graphic panels above
            are editorial placeholders, not reproductions of final project artwork;
            replace them with approved project images as they become available.
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
