import Head from 'next/head';
import type { ReactNode } from 'react';

type Props = { active: string; children: ReactNode };

const links = [
  ['Home', '/creativhands-website-preview/'],
  ['Our Work', '/creativhands-website-preview/work/'],
  ['Services', '/creativhands-website-preview/services/'],
  ['Approach', '/creativhands-website-preview/approach/'],
  ['About', '/creativhands-website-preview/about/'],
  ['Contact', '/creativhands-website-preview/contact/'],
];

export default function SiteShell({ active, children }: Props) {
  return (
    <>
      <Head>
        <title>{active} | CreativHands — Creativity Builds Brands</title>
        <meta
          name="description"
          content="CreativHands is a creative and digital studio building distinctive brands, websites and growth-focused digital experiences."
        />
        <meta name="theme-color" content="#082A3B" />
        <meta property="og:site_name" content="CreativHands" />
        <meta property="og:title" content="CreativHands — Creativity Builds Brands" />
        <meta property="og:description" content="Creative thinking and digital precision for distinctive brands, websites and growth-focused digital experiences." />
        <meta property="og:type" content="website" />
        <link rel="icon" type="image/png" sizes="64x64" href="/creativhands-website-preview/creativhands-icon.png?v=3" />
        <link rel="apple-touch-icon" href="/creativhands-website-preview/creativhands-icon.png?v=3" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="/creativhands-website-preview/" aria-label="CreativHands home">
          <img className="brand-logo" src="/creativhands-website-preview/creativhands-logo.svg" alt="CreativHands Digital Marketing Agency" />
        </a>
        <nav className="nav" aria-label="Main navigation">
          {links.map(([label, href]) => (
            <a
              key={label}
              className={active === label ? 'active' : ''}
              aria-current={active === label ? 'page' : undefined}
              href={href}
            >
              {label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="/creativhands-website-preview/contact/">
          LET'S TALK ↗
        </a>
      </header>
      {children}
      <footer className="site-footer">
        <div className="footer-top">
          <div className="footer-brand">
            <a className="brand" href="/creativhands-website-preview/">
              <img className="brand-logo" src="/creativhands-website-preview/creativhands-logo.svg" alt="CreativHands Digital Marketing Agency" />
            </a>
            <p>
              Creative thinking and digital precision for brands ready to move
              forward.
            </p>
          </div>
          <div className="footer-col">
            <strong>EXPLORE</strong>
            <a href="/creativhands-website-preview/">Home</a>
            <a href="/creativhands-website-preview/work/">Our Work</a>
            <a href="/creativhands-website-preview/services/">Services</a>
            <a href="/creativhands-website-preview/approach/">Approach</a>
            <a href="/creativhands-website-preview/about/">About</a>
            <a href="/creativhands-website-preview/contact/">Contact</a>
          </div>
          <div className="footer-col">
            <strong>WHAT WE DO</strong>
            <a href="/creativhands-website-preview/services/">Branding</a>
            <a href="/creativhands-website-preview/services/">Web Design</a>
            <a href="/creativhands-website-preview/services/">Digital Marketing</a>
            <a href="/creativhands-website-preview/services/">Content & Creative</a>
          </div>
          <div className="footer-col">
            <strong>CONNECT</strong>
            <a
              href="https://wa.me/message/4OYE4UEKFTS4N1"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp ↗
            </a>
            <a
              href="https://instagram.com/creativhandsstudio"
              target="_blank"
              rel="noreferrer"
            >
              Instagram ↗
            </a>
            <a
              href="https://www.tiktok.com/@creativhandsstudio"
              target="_blank"
              rel="noreferrer"
            >
              TikTok ↗
            </a>
            <a
              href="https://getcreativnow.com.ng"
              target="_blank"
              rel="noreferrer"
            >
              Current website ↗
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} CreativHands. All rights reserved.
          </span>
          <span>BUILT ON IDEAS. DESIGNED FOR IMPACT.</span>
        </div>
      </footer>
    </>
  );
}
