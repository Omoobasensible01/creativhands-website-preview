import SiteShell from '../components/SiteShell';

export default function Home() {
  return (
    <SiteShell active="Home">
      <main id="main-content">
        <section className="hero section-wrap">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-line" /> CREATIVE THINKING. DIGITAL
              PRECISION.
            </p>
            <h1>
              Creativity
              <br />
              <em>builds</em> brands.
            </h1>
            <p className="hero-intro">
              We turn ambitious ideas into distinctive brands, digital
              experiences and marketing that moves businesses forward.
            </p>
            <div className="hero-actions">
              <a className="button button-gold" href="/creativhands-website-preview/work/">
                Explore our work <span>↗</span>
              </a>
              <a className="text-link" href="/creativhands-website-preview/contact/">
                Start a project <span>→</span>
              </a>
            </div>
            <div className="hero-note">
              <span className="pulse-dot" /> INDEPENDENT CREATIVE & DIGITAL
              STUDIO
            </div>
          </div>
          <div
            className="hero-art"
            aria-label="Abstract brand design composition"
          >
            <div className="art-frame">
              <div className="art-topline">
                <span>CH / STUDIO</span>
                <span>EST. 2021</span>
              </div>
              <img className="hero-mark" src="/creativhands-website-preview/favicon.svg" alt="CreativHands hand-mark symbol" />
              <div className="hero-art-copy">IDEAS<br /><em>INTO</em><br />IMPACT</div>
              <div className="art-bottom">
                <span>IDEAS INTO IMPACT</span>
                <span>01 — 05</span>
              </div>
              <div className="art-stamp">
                MAKE
                <br />
                IT
                <br />
                <b>MATTER.</b>
              </div>
            </div>
            <div className="art-caption">
              A DIFFERENT KIND OF CREATIVE PARTNER
            </div>
          </div>
          <div className="hero-index">01 / 05</div>
        </section>
        <section className="ticker" aria-label="Our capabilities">
          <div className="ticker-track">
            <span>BRAND STRATEGY</span>
            <i>✳</i>
            <span>DIGITAL EXPERIENCES</span>
            <i>✳</i>
            <span>CREATIVE CONTENT</span>
            <i>✳</i>
            <span>GROWTH MARKETING</span>
            <i>✳</i>
            <span>BRAND STRATEGY</span>
            <i>✳</i>
          </div>
        </section>
        <section className="section-wrap intro-section">
          <div className="section-kicker">01 / WHAT WE DO</div>
          <div className="intro-grid">
            <h2>
              Good design gets attention.
              <br />
              <em>Great thinking</em> earns trust.
            </h2>
            <div>
              <p className="large-copy">
                CreativHands brings strategy, design and digital execution
                together to help businesses show up with clarity and confidence.
              </p>
              <a className="text-link dark-link" href="/creativhands-website-preview/services/">
                Discover our services <span>→</span>
              </a>
            </div>
          </div>
          <div className="capability-grid">
            <article className="capability">
              <span>01</span>
              <div className="cap-icon">✳</div>
              <h3>Build a brand</h3>
              <p>
                Positioning, identity and visual systems that make your business
                recognisable.
              </p>
            </article>
            <article className="capability">
              <span>02</span>
              <div className="cap-icon">⌘</div>
              <h3>Create digitally</h3>
              <p>
                Websites, e-commerce experiences and content designed around
                your audience.
              </p>
            </article>
            <article className="capability">
              <span>03</span>
              <div className="cap-icon">↗</div>
              <h3>Grow with intent</h3>
              <p>
                Marketing, lead generation and automation that support
                measurable business goals.
              </p>
            </article>
          </div>
        </section>
        <section className="community-section">
          <div className="section-wrap community-inner">
            <div className="community-visual">
              <span className="visual-tag">COMMUNITY / BRAND STORY</span>
              <div className="visual-ring" />
              <div className="community-visual-type">
                Connect.<br />Collaborate.<br /><em>Grow.</em>
              </div>
              <span className="visual-no">BUSINESS CONNECT NG</span>
            </div>
            <div className="community-copy">
              <p className="eyebrow">A COMMUNITY BY CREATIVHANDS</p>
              <h2>Good connections<br /><em>create opportunities.</em></h2>
              <p>
                Business Connect NG brings entrepreneurs, freelancers,
                professionals and business owners together to connect, share
                ideas, collaborate and grow. Join the WhatsApp community and
                become part of the conversation.
              </p>
              <a
                className="button button-gold"
                href="https://chat.whatsapp.com/FelwRHhMQmGAT2O2qQu3tI"
                target="_blank"
                rel="noreferrer"
              >
                Join the WhatsApp Group <span>↗</span>
              </a>
            </div>
          </div>
        </section>
        <section className="feature-band">
          <div className="section-wrap feature-inner">
            <div>
              <p className="eyebrow">SELECTED WORK / 2026</p>
              <h2>
                Thoughtful work.
                <br />
                <em>Real-world purpose.</em>
              </h2>
            </div>
            <p>
              From brand identity and educational campaigns to community
              storytelling, explore a selection of creative work and concept
              explorations.
            </p>
            <a className="button button-outline" href="/creativhands-website-preview/work/">
              View the portfolio <span>↗</span>
            </a>
          </div>
        </section>
        <section className="section-wrap closing-cta">
          <p className="eyebrow">HAVE A GOOD IDEA?</p>
          <h2>
            Let's give it
            <br />
            <em>a great direction.</em>
          </h2>
          <a className="button button-gold" href="/creativhands-website-preview/contact/">
            Tell us about your project <span>↗</span>
          </a>
        </section>
      </main>
    </SiteShell>
  );
}
