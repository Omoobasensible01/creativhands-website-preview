import { useRef, useState } from 'react';
import SiteShell from '../components/SiteShell';

const filters = [
  { id: 'all', label: 'ALL PROJECTS' }, { id: 'branding', label: 'BRANDING' },
  { id: 'campaigns', label: 'CAMPAIGNS' }, { id: 'web-design', label: 'WEBSITE DESIGN' },
  { id: 'ecommerce', label: 'E-COMMERCE' }, { id: 'seo', label: 'SEO' },
  { id: 'graphic-design', label: 'GRAPHIC DESIGN' }, { id: 'video-content', label: 'VIDEO & CONTENT' },
  { id: 'social-media', label: 'SOCIAL MEDIA' }, { id: 'advertising', label: 'ADVERTISING' },
  { id: 'lead-generation', label: 'LEAD GENERATION' }, { id: 'email-automation', label: 'EMAIL AUTOMATION' },
  { id: 'brand-applications', label: 'BRAND APPLICATIONS' },
];
type Project = { title: string; type: string; key: string; line: string; categories: string[]; status: string; desc: string; };
const projects: Project[] = [
  { title: "Danny's HairLuxe", type: 'Brand identity', key: 'HAIRLUXE', line: 'Beauty with intention.', categories: ['branding','graphic-design','brand-applications'], status: 'Ready to showcase', desc: 'A multi-page brand identity presentation exploring a polished, contemporary beauty brand system. Final public case study should use approved contact details and remove presentation placeholders.' },
  { title: 'CreativHands Campaigns', type: 'Educational content', key: 'LEARN / APPLY / GROW', line: 'Make ideas work harder.', categories: ['campaigns','graphic-design','social-media'], status: 'Ready to showcase', desc: 'A collection of educational carousel content designed to make digital marketing concepts easier for business owners and creators to understand.' },
  { title: 'Orbit Clothings', type: 'Brand identity concept', key: 'ORBIT CLOTHINGS', line: 'Move in your own orbit.', categories: ['branding','graphic-design','brand-applications'], status: 'Concept demonstration', desc: 'A self-directed fashion brand identity exploration. Presented transparently as a concept demonstration, not commissioned client work.' },
  { title: 'CreativHands Promotional Assets', type: 'Promotional campaign', key: 'CREATIVE / PROMOTION', line: 'Make your next move count.', categories: ['campaigns','graphic-design','advertising','social-media'], status: 'Ready to showcase', desc: 'Promotional design assets developed to communicate services, offers and brand messages with a consistent visual language.' },
  { title: 'Business Connect NG Community Branding', type: 'Community branding & social content', key: 'BUSINESS CONNECT NG', line: 'Connect. Share. Grow.', categories: ['branding','campaigns','graphic-design','social-media'], status: 'Completed', desc: 'Community launch and communication assets, including an Instagram carousel, membership messaging and a growth-focused content direction for Business Connect NG.' },
  { title: 'CreativHands Seasonal Social Campaign', type: 'Seasonal social media campaign', key: 'SEASONAL / SOCIAL', line: 'Celebrate the moment.', categories: ['campaigns','graphic-design','social-media','advertising'], status: 'Completed', desc: 'Seasonal brand communications and social-first creative, including the CreativHands Christmas greeting and TikTok campaign content.' },
  { title: 'CreativHands Agency Portfolio Film', type: 'Agency showreel', key: 'MOTION / SHOWREEL', line: 'Ideas into visual impact.', categories: ['campaigns','video-content','advertising'], status: 'Production / completion to verify', desc: 'A planned 20-second agency portfolio film bringing together an AI presenter and project showcase visuals. Listed as in production until the final export is confirmed.' },
  { title: 'CreativHands Website', type: 'Website design & digital presence', key: 'WEB / AGENCY EXPERIENCE', line: 'A digital home for creativity.', categories: ['web-design','branding','brand-applications'], status: 'In progress', desc: 'The CreativHands multi-page website experience, with dedicated service, work, approach, about and contact pages, built around the approved brand identity.' },
  { title: 'Ileya Properties Africa', type: 'Real estate SaaS / website concept', key: 'DIGITAL PRODUCT / REAL ESTATE', line: 'Where Africa finds home.', categories: ['web-design','brand-applications'], status: 'In progress', desc: 'An AI-assisted real estate marketing and operations platform concept, including realtor-facing workflows and a planned dashboard experience. Presented as an ongoing digital product project.' },
  { title: 'Business Connect NG Video Advert', type: 'Video production', key: 'MOTION / VIDEO STORY', line: 'A story in every frame.', categories: ['video-content','social-media','advertising'], status: 'In progress', desc: 'A six-scene cinematic community advert currently in production. This project will be updated when the final video is complete.' },
];
function artwork(project: Project, index: number, variant: number) {
  const dark = (index + variant) % 3 !== 1;
  const bg = dark ? '#082A3B' : '#F8F6F1';
  const fg = dark ? '#F8F6F1' : '#082A3B';
  const accent = '#FFC629';
  const title = project.line.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const pattern = variant === 0
    ? '<circle cx="890" cy="365" r="235" fill="none" stroke="#FFC629" stroke-width="2" opacity=".75"/><circle cx="890" cy="365" r="178" fill="none" stroke="#FFC629" opacity=".45"/><circle cx="890" cy="365" r="112" fill="none" stroke="#FFC629" opacity=".3"/><path d="M650 600L1120 130" stroke="#FFC629" opacity=".4"/>'
    : '<rect x="710" y="115" width="360" height="500" rx="180" fill="none" stroke="#FFC629" stroke-width="2"/><path d="M710 365H1070M890 115V615" stroke="#FFC629" opacity=".4"/><circle cx="890" cy="365" r="78" fill="#FFC629" opacity=".18"/>';
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 760"><rect width="1200" height="760" fill="' + bg + '"/><g stroke="' + fg + '" opacity=".07"><path d="M0 190H1200M0 380H1200M0 570H1200M300 0V760M600 0V760M900 0V760"/></g>' + pattern + '<text x="72" y="78" fill="' + fg + '" font-family="Arial,sans-serif" font-size="20" font-weight="700" letter-spacing="5">CREATIVHANDS / SELECTED WORK</text><text x="74" y="170" fill="' + accent + '" font-family="Arial,sans-serif" font-size="18" font-weight="700" letter-spacing="4">' + project.key + '</text><text x="72" y="350" fill="' + fg + '" font-family="Georgia,serif" font-size="76" font-style="italic">' + title + '</text><path d="M72 430H520" stroke="' + accent + '" stroke-width="3"/><text x="74" y="495" fill="' + fg + '" opacity=".78" font-family="Arial,sans-serif" font-size="17" letter-spacing="4">' + project.title.toUpperCase() + '</text><text x="74" y="700" fill="' + fg + '" opacity=".6" font-family="Arial,sans-serif" font-size="14" letter-spacing="4">PROJECT VISUAL STUDY / ' + (variant + 1) + ' OF 2</text><text x="1110" y="700" text-anchor="end" fill="' + fg + '" opacity=".6" font-family="Arial,sans-serif" font-size="14">CH / ' + String(index + 1).padStart(2, '0') + '</text></svg>';
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}
function ProjectGallery({ project, index }: { project: Project; index: number }) {
  const [active, setActive] = useState(0);
  const touchStart = useRef<number | null>(null);
  const images = [0, 1].map((variant) => artwork(project, index, variant));
  const move = (direction: number) => setActive((current) => (current + direction + images.length) % images.length);
  return (
    <div className="work-gallery" aria-label={project.title + ' image gallery'}
      onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
      onTouchEnd={(event) => { if (touchStart.current === null) return; const delta = event.changedTouches[0].clientX - touchStart.current; if (Math.abs(delta) > 35) move(delta < 0 ? 1 : -1); touchStart.current = null; }}>
      <div className="work-gallery-track">
        {images.map((src, imageIndex) => <img key={imageIndex} className={'work-gallery-image' + (active === imageIndex ? ' active' : '')} src={src} alt={project.title + ' visual preview ' + (imageIndex + 1)} />)}
      </div>
      <span className="gallery-label">PROJECT VISUAL / {String(index + 1).padStart(2, '0')}</span>
      <button className="gallery-arrow gallery-prev" type="button" onClick={() => move(-1)} aria-label={'Previous image for ' + project.title}>‹</button>
      <button className="gallery-arrow gallery-next" type="button" onClick={() => move(1)} aria-label={'Next image for ' + project.title}>›</button>
      <div className="gallery-dots" aria-label="Choose image">
        {images.map((src, imageIndex) => <button key={imageIndex} type="button" className={'gallery-dot' + (active === imageIndex ? ' active' : '')} onClick={() => setActive(imageIndex)} aria-label={'Show image ' + (imageIndex + 1)} aria-pressed={active === imageIndex} />)}
      </div>
    </div>
  );
}
export default function Work() {
  const [activeFilter, setActiveFilter] = useState('all');
  const visibleProjects = activeFilter === 'all' ? projects : projects.filter((project) => project.categories.includes(activeFilter));
  return (
    <SiteShell active="Our Work">
      <main id="main-content">
        <section className="page-hero"><div className="section-wrap">
          <p className="eyebrow">02 / SELECTED WORK</p><h1>Ideas made<br /><em>visible.</em></h1>
          <p>A selection of brand identity, campaign design and digital storytelling. Browse each project gallery to explore its visual direction, and check the status for work that is complete, conceptual or still in production.</p>
        </div></section>
        <section className="section-wrap page-content">
          <div className="filter-row" aria-label="Filter projects by service">
            {filters.map((filter) => <button className={'filter-pill' + (activeFilter === filter.id ? ' selected' : '')} type="button" key={filter.id} aria-pressed={activeFilter === filter.id} onClick={() => setActiveFilter(filter.id)}>{filter.label}{filter.id === 'all' ? ' · ' + projects.length.toString().padStart(2, '0') : ''}</button>)}
          </div>
          <div className="work-grid" aria-live="polite">
            {visibleProjects.map((project, i) => <article className="work-card" key={project.title}>
              <ProjectGallery project={project} index={projects.indexOf(project)} />
              <div className="work-meta"><h3>{project.title}</h3><span className={'status ' + (project.status === 'Concept demonstration' ? 'concept' : project.status !== 'Completed' ? 'progress' : '')}>{project.status}</span></div>
              <p className="work-type">{project.type}</p><p className="work-desc">{project.desc}</p>
            </article>)}
            {visibleProjects.length === 0 && <p className="work-empty">No projects in this category yet. New work will appear here as it is added.</p>}
          </div>
          <div className="work-footnote"><strong>Portfolio transparency:</strong> Orbit Clothings is a concept demonstration. Projects marked in progress or awaiting final production confirmation are labelled accordingly. Gallery covers are custom-designed visual previews, not claims of completed client deliverables; original project artwork can replace these previews as it is approved for publication.</div>
        </section>
      </main>
    </SiteShell>
  );
}
