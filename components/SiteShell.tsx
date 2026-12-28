import Head from 'next/head';
import { useEffect, useState } from 'react';
import CmsPageRenderer, { CmsPage } from './CmsPageRenderer';
import type { ReactNode } from 'react';

type Props = { active: string; children: ReactNode };
const CMS_API = 'https://api-v2.appdeploy.ai/app/dfb53240d0f141aaab';
const pageIds: Record<string, string> = { Home: 'home', 'Our Work': 'work', Services: 'services', Approach: 'approach', About: 'about', Contact: 'contact' };

const links = [
  ['Home', '/'],
  ['Our Work', '/work/'],
  ['Services', '/services/'],
  ['Approach', '/approach/'],
  ['About', '/about/'],
  ['Contact', '/contact/'],
];

export default function SiteShell({ active, children }: Props) {
  const [cmsPage, setCmsPage] = useState<CmsPage | null>(null);
  const [cmsMedia, setCmsMedia] = useState<Record<string, string>>({});

  useEffect(() => {
    let cancelled = false;
    fetch(CMS_API + '/api/public/site-content', { cache: 'no-store' })
      .then((response) => { if (!response.ok) throw new Error('CMS unavailable'); return response.json(); })
      .then((data: { content?: { pages?: CmsPage[]; theme?: { primary: string; accent: string; background: string; text: string } }; media?: Record<string, string> }) => {
        if (cancelled || !data.content?.pages) return;
        const found = data.content.pages.find((page) => page.id === pageIds[active]);
        if (found) setCmsPage(found);
        setCmsMedia(data.media || {});
        if (data.content.theme) {
          const root = document.documentElement;
          root.style.setProperty('--cms-primary', data.content.theme.primary);
          root.style.setProperty('--cms-accent', data.content.theme.accent);
          root.style.setProperty('--cms-background', data.content.theme.background);
          root.style.setProperty('--cms-text', data.content.theme.text);
        }
      })
      .catch(() => { /* Existing static page remains the safe fallback. */ });
    return () => { cancelled = true; };
  }, [active]);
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
        <title>{cmsPage?.seoTitle || `${active} | CreativHands — Creativity Builds Brands`}</title>
        <meta
          name="description"
          content={cmsPage?.seoDescription || "CreativHands is a creative and digital studio building distinctive brands, websites and growth-focused digital experiences."}
        />
        <meta name="theme-color" content="#082A3B" />
        <meta property="og:site_name" content="CreativHands" />
        <meta property="og:title" content="CreativHands — Creativity Builds Brands" />
        <meta property="og:description" content="Creative thinking and digital precision for distinctive brands, websites and growth-focused digital experiences." />
        <meta property="og:type" content="website" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=4" />
        <link rel="apple-touch-icon" href="/creativhands-icon.png?v=4" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="/" aria-label="CreativHands home">
          <img className="brand-logo" src="/creativhands-logo.svg" alt="CreativHands Digital Marketing Agency" />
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
        <a className="header-cta" href="/contact/">
          LET'S TALK ↗
        </a>
      </header>
      {cmsPage ? <CmsPageRenderer page={cmsPage} media={cmsMedia} /> : children}
      <footer className="site-footer">
        <div className="footer-top">
          <div className="footer-brand">
            <a className="brand" href="/">
              <img className="brand-logo" src="/creativhands-logo.svg" alt="CreativHands Digital Marketing Agency" />
            </a>
            <p>
              Creative thinking and digital precision for brands ready to move
              forward.
            </p>
          </div>
          <div className="footer-col">
            <strong>EXPLORE</strong>
            <a href="/">Home</a>
            <a href="/work/">Our Work</a>
            <a href="/services/">Services</a>
            <a href="/approach/">Approach</a>
            <a href="/about/">About</a>
            <a href="/contact/">Contact</a>
          </div>
          <div className="footer-col">
            <strong>WHAT WE DO</strong>
            <a href="/services/">Branding</a>
            <a href="/services/">Web Design</a>
            <a href="/services/">Digital Marketing</a>
            <a href="/services/">Content & Creative</a>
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
