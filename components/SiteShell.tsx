import Head from 'next/head';
import { useEffect } from 'react';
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
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    const selectors = ['main > section', '.hero-copy', '.hero-art', '.capability', '.process-card', '.value-card', '.service-row', '.work-card', '.community-inner', '.about-grid', '.contact-grid', '.closing-cta'];
    const elements = Array.from(document.querySelectorAll<HTMLElement>(selectors.join(',')));
    elements.forEach((element, index) => {
      element.dataset.reveal = 'true';
      if (element.matches('.capability, .process-card, .value-card, .service-row, .work-card')) {
        element.style.setProperty('--reveal-delay', String((index % 4) * 75) + 'ms');
      }
    });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
    elements.forEach((element) => observer.observe(element));
    document.documentElement.classList.add('motion-ready');
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('motion-ready');
    };
  }, []);

  return (
    <>
      <Head>
        {active === 'Home' && (
          <meta name="business-profile-verification" content="RW_tY7c7sk0_khb4V0FNlFSvRR32I53rWO5u4B9_6wM" />
        )}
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
        <link rel="icon" type="image/svg+xml" href="/creativhands-website-preview/favicon.svg?v=4" />
        <link rel="apple-touch-icon" href="/creativhands-website-preview/creativhands-icon.png?v=4" />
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
