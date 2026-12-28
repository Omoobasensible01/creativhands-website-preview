import { useEffect, useRef, useState } from 'react';

type HeroImage = { url: string; alt?: string };

// Public feed contract for the Cloudflare-powered website editor:
// GET /public/hero-images -> { "images": [{ "url": "https://...", "alt": "..." }] }
const HERO_FEED_URL = 'https://api.getcreativnow.com.ng/public/hero-images';
const MAX_HERO_IMAGES = 10;

export default function HeroImageCarousel() {
  const [images, setImages] = useState<HeroImage[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [outgoingIndex, setOutgoingIndex] = useState<number | null>(null);
  const transitionTimer = useRef<number | null>(null);
  const pointerStart = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(HERO_FEED_URL)
      .then((response) => {
        if (!response.ok) throw new Error('Hero image feed unavailable');
        return response.json();
      })
      .then((data: { images?: HeroImage[] }) => {
        if (cancelled || !Array.isArray(data.images)) return;
        setImages(data.images
          .filter((item) => item && typeof item.url === 'string' && item.url.trim())
          .slice(0, MAX_HERO_IMAGES));
      })
      .catch(() => {
        // Keep the branded fallback artwork visible until the editor feed is online.
      });
    return () => { cancelled = true; };
  }, []);

  const goTo = (nextIndex: number) => {
    if (nextIndex === activeIndex) return;
    setOutgoingIndex(activeIndex);
    setActiveIndex(nextIndex);
    if (transitionTimer.current !== null) window.clearTimeout(transitionTimer.current);
    transitionTimer.current = window.setTimeout(() => setOutgoingIndex(null), 900);
  };

  useEffect(() => {
    if (images.length < 2) return;
    const timer = window.setTimeout(() => goTo((activeIndex + 1) % images.length), 5600);
    return () => window.clearTimeout(timer);
  }, [activeIndex, images.length]);

  useEffect(() => () => {
    if (transitionTimer.current !== null) window.clearTimeout(transitionTimer.current);
  }, []);

  const move = (direction: number) => {
    if (images.length < 2) return;
    goTo((activeIndex + direction + images.length) % images.length);
  };

  if (!images.length) {
    return (
      <div className="art-frame hero-art-fallback">
        <div className="art-topline"><span>CH / STUDIO</span><span>EST. 2021</span></div>
        <img className="hero-mark" src="/favicon.svg" alt="CreativHands hand-mark symbol" />
        <div className="hero-art-copy">IDEAS<br /><em>INTO</em><br />IMPACT</div>
        <div className="art-bottom"><span>IDEAS INTO IMPACT</span><span>01 — 10</span></div>
        <div className="art-stamp">MAKE<br />IT<br /><b>MATTER.</b></div>
      </div>
    );
  }

  return (
    <div
      className="art-frame hero-carousel"
      aria-label="Selected CreativHands design work"
      onPointerDown={(event) => { pointerStart.current = event.clientX; }}
      onPointerUp={(event) => {
        if (pointerStart.current === null) return;
        const distance = event.clientX - pointerStart.current;
        if (Math.abs(distance) > 35) move(distance < 0 ? 1 : -1);
        pointerStart.current = null;
      }}
    >
      <div className="hero-carousel-topline"><span>CH / SELECTED WORK</span><span>CREATIVE PORTFOLIO</span></div>
      <div className="hero-carousel-stage">
        {outgoingIndex !== null && images[outgoingIndex] && (
          <img
            key={images[outgoingIndex].url + '-outgoing'}
            className="hero-carousel-image hero-carousel-image-outgoing"
            src={images[outgoingIndex].url}
            alt=""
            aria-hidden="true"
            draggable={false}
          />
        )}
        <img
          key={images[activeIndex].url}
          className="hero-carousel-image"
          src={images[activeIndex].url}
          alt={images[activeIndex].alt || 'CreativHands selected design work'}
          draggable={false}
        />
      </div>
      <div className="hero-carousel-bottom">
        <span>IDEAS INTO IMPACT</span>
        <span>{String(activeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span>
      </div>
      {images.length > 1 && (
        <div className="hero-carousel-controls" aria-label="Carousel controls">
          <button type="button" onClick={() => move(-1)} aria-label="Previous image">←</button>
          <div className="hero-carousel-dots">
            {images.map((image, index) => (
              <button
                key={image.url + index}
                type="button"
                className={index === activeIndex ? 'active' : ''}
                onClick={() => goTo(index)}
                aria-label={`Show image ${index + 1}`}
                aria-current={index === activeIndex ? 'true' : undefined}
              />
            ))}
          </div>
          <button type="button" onClick={() => move(1)} aria-label="Next image">→</button>
        </div>
      )}
    </div>
  );
}
