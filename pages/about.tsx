import SiteShell from '../components/SiteShell';

export default function About() {
  return (
    <SiteShell active="About">
      <main id="main-content">
        <section className="page-hero">
          <div className="section-wrap">
            <p className="eyebrow">05 / THE STUDIO</p>
            <h1>
              Creative hands.
              <br />
              <em>Clear direction.</em>
            </h1>
            <p>
              We believe every business has a story worth telling — and that
              thoughtful creative work can help the right people see it.
            </p>
          </div>
        </section>
        <section className="section-wrap page-content">
          <div className="about-grid">
            <div className="about-statement">
              We bring ideas, identity and digital tools together to help
              businesses <em>show up better.</em>
            </div>
            <div className="about-copy">
              <p>
                CreativHands is a creative and digital studio focused on helping
                businesses communicate with confidence. Our work spans brand
                identity, website experiences, content, digital marketing and
                practical growth systems.
              </p>
              <p>
                We approach each project by understanding the business behind
                the brief. The goal is not simply to make something look good;
                it is to create work with a clear purpose, a consistent identity
                and a useful role in the customer journey.
              </p>
              <p>
                From a first brand impression to a more connected digital
                presence, we help turn scattered ideas into a direction
                businesses can build on.
              </p>
            </div>
          </div>
          <div className="section-kicker" style={{ marginTop: 88 }}>
            WHAT GUIDES OUR WORK
          </div>
          <div className="values-grid">
            <article className="value-card">
              <span>01 / CLARITY</span>
              <h3>Purpose before decoration</h3>
              <p>
                Every design decision should support a message, an audience or
                an objective.
              </p>
            </article>
            <article className="value-card">
              <span>02 / CREATIVITY</span>
              <h3>Distinctive by design</h3>
              <p>
                We look for thoughtful ways to make each brand and project feel
                recognisable.
              </p>
            </article>
            <article className="value-card">
              <span>03 / PARTNERSHIP</span>
              <h3>Build together</h3>
              <p>
                Good work comes from clear communication, honest expectations
                and collaboration.
              </p>
            </article>
          </div>
        </section>
        <section className="feature-band">
          <div className="section-wrap feature-inner">
            <div>
              <p className="eyebrow">OUR BELIEF</p>
              <h2>
                Make it clear.
                <br />
                <em>Make it matter.</em>
              </h2>
            </div>
            <p>
              Creative work should do more than fill a space. It should help
              people understand, remember and act.
            </p>
            <a className="button button-outline" href="/creativhands-website-preview/contact/">
              Work with us <span>↗</span>
            </a>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
