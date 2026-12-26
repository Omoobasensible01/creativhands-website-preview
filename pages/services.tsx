import SiteShell from '../components/SiteShell';

const services = [
  [
    '01',
    'Brand strategy & identity',
    'Positioning, naming support, visual identity, brand guidelines and a clear system for consistent brand expression.',
  ],
  [
    '02',
    'Website design',
    'Responsive business websites built to communicate clearly and turn visitors into enquiries.',
  ],
  [
    '03',
    'E-commerce website design',
    'Online storefronts designed to make product discovery, shopping and customer journeys easier.',
  ],
  [
    '04',
    'Search engine optimisation',
    'On-page SEO foundations and content structure to improve discoverability and search visibility.',
  ],
  [
    '05',
    'Graphic design',
    'Campaign artwork, social media designs, marketing collateral and branded visual communication.',
  ],
  [
    '06',
    'Video & content editing',
    'Short-form video editing, motion-led content and creative assets for digital platforms.',
  ],
  [
    '07',
    'Social media management',
    'Content planning, page management and consistent publishing, with optional motion-video packages for brands that want more dynamic social content.',
  ],
  [
    '08',
    'Social media advertising',
    'Campaign setup, creative direction and audience-focused paid social promotion.',
  ],
  [
    '09',
    'Lead generation',
    'Practical lead capture and follow-up journeys designed to support business development.',
  ],
  [
    '10',
    'Email automation',
    'Automated email journeys that help businesses welcome, nurture and follow up with prospects.',
  ],
  [
    '11',
    'Brand applications',
    'Branded stationery, marketing collateral, campaign assets and practical visual applications that keep your identity consistent.',
  ],
];

export default function Services() {
  return (
    <SiteShell active="Services">
      <main id="main-content">
        <section className="page-hero">
          <div className="section-wrap">
            <p className="eyebrow">03 / OUR SERVICES</p>
            <h1>
              Strategy meets
              <br />
              <em>creative execution.</em>
            </h1>
            <p>
              One creative partner for the brand, digital and marketing work
              that helps your business move with purpose.
            </p>
          </div>
        </section>
        <section className="section-wrap page-content">
          <div className="service-list">
            {services.map(([num, title, desc]) => (
              <article className="service-row" key={num}>
                <span className="service-num">{num}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
                <span className="service-arrow">↗</span>
              </article>
            ))}
          </div>
          <div className="process-grid">
            <article className="process-card">
              <span>01 / DISCOVER</span>
              <h3>Understand the brief</h3>
              <p>
                We start with your goals, audience, challenges and desired
                outcome.
              </p>
            </article>
            <article className="process-card">
              <span>02 / DEFINE</span>
              <h3>Set the direction</h3>
              <p>
                We agree the creative approach, scope and priorities before
                production.
              </p>
            </article>
            <article className="process-card">
              <span>03 / CREATE</span>
              <h3>Make it happen</h3>
              <p>
                Design and digital execution are developed with clarity and
                consistency.
              </p>
            </article>
            <article className="process-card">
              <span>04 / REFINE</span>
              <h3>Prepare to launch</h3>
              <p>
                We review, refine and prepare the approved work for delivery.
              </p>
            </article>
          </div>
          <div style={{ marginTop: 58 }}>
            <a className="button button-gold" href="/creativhands-website-preview/contact/">
              Discuss a project <span>↗</span>
            </a>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
