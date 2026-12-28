import { FormEvent, useState } from 'react';

export type CmsSection = {
  id: string;
  type: string;
  title: string;
  body: string;
  mediaPath?: string;
  cards: Array<{ id: string; title: string; body: string; mediaPath?: string }>;
};
export type CmsPage = {
  id: string;
  name: string;
  slug: string;
  seoTitle: string;
  seoDescription: string;
  sections: CmsSection[];
};
type Props = { page: CmsPage; media: Record<string, string> };

function Media({ path, media }: { path?: string; media: Record<string, string> }) {
  if (!path || !media[path]) return null;
  if (/\.(mp4|mov|webm)$/i.test(path)) {
    return <video className="cms-media" src={media[path]} controls playsInline preload="metadata" />;
  }
  return <img className="cms-media" src={media[path]} alt="" loading="lazy" />;
}

function EnquiryForm() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setError('');
    const data = new FormData(event.currentTarget);
    const payload = {
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      phone: String(data.get('whatsapp') || '').trim(),
      returnContact: String(data.get('returnContact') || '').trim(),
      service: String(data.get('service') || '').trim(),
      budget: String(data.get('budget') || '').trim(),
      message: String(data.get('brief') || '').trim()
    };
    try {
      const response = await fetch('https://api-v2.appdeploy.ai/app/dfb53240d0f141aaab/api/public/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result?.error || 'Your enquiry could not be submitted. Please try again.');
      setSent(true);
      event.currentTarget.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Your enquiry could not be submitted. Please try WhatsApp instead.');
    } finally {
      setSending(false);
    }
  }
  if (sent) {
    return <div className="cms-form-success" role="status">
      <h3>Thank you. Your enquiry has been received.</h3>
      <p>Our team will review your brief and get back to you using your preferred contact method.</p>
      <a className="button button-gold" href="https://wa.me/message/4OYE4UEKFTS4N1" target="_blank" rel="noreferrer">Message us on WhatsApp ↗</a>
    </div>;
  }
  return <form className="enquiry-form cms-enquiry-form" onSubmit={submit}>
    <div className="form-grid">
      <div className="form-field"><label htmlFor="cms-name">YOUR NAME *</label><input id="cms-name" name="name" placeholder="Full name" required /></div>
      <div className="form-field"><label htmlFor="cms-email">EMAIL ADDRESS *</label><input id="cms-email" name="email" type="email" placeholder="you@example.com" required /></div>
      <div className="form-field"><label htmlFor="cms-whatsapp">WHATSAPP NUMBER</label><input id="cms-whatsapp" name="whatsapp" type="tel" placeholder="+234 801 234 5678" /></div>
      <div className="form-field"><label htmlFor="cms-return">PREFERRED CONTACT</label><select id="cms-return" name="returnContact" defaultValue=""><option value="">Select preference</option><option>WhatsApp</option><option>Phone call</option><option>Email</option><option>No preference</option></select></div>
      <div className="form-field"><label htmlFor="cms-service">WHAT DO YOU NEED? *</label><select id="cms-service" name="service" required defaultValue=""><option value="" disabled>Select a service</option><option>Brand strategy & identity</option><option>Website design</option><option>E-commerce website</option><option>Graphic design</option><option>Video & content editing</option><option>Social media advertising</option><option>SEO</option><option>Lead generation</option><option>Email automation</option><option>Multiple services / Not sure</option></select></div>
      <div className="form-field"><label htmlFor="cms-budget">PROJECT BUDGET</label><select id="cms-budget" name="budget" defaultValue=""><option value="">Select a range (optional)</option><option>Below ₦100,000</option><option>₦100,000 – ₦250,000</option><option>₦250,000 – ₦500,000</option><option>₦500,000 – ₦1,000,000</option><option>Above ₦1,000,000</option><option>Let's discuss</option></select></div>
      <div className="form-field full"><label htmlFor="cms-brief">TELL US ABOUT YOUR PROJECT *</label><textarea id="cms-brief" name="brief" placeholder="What are you trying to achieve?" required /></div>
    </div>
    {error && <p className="form-error" role="alert">{error} <a href="https://wa.me/message/4OYE4UEKFTS4N1" target="_blank" rel="noreferrer">Contact us on WhatsApp</a>.</p>}
    <button className="button button-gold" type="submit" disabled={sending}>{sending ? 'Submitting…' : 'Send project enquiry ↗'}</button>
    <p className="form-note">Your enquiry is stored securely in our lead inbox. We will contact you using your preferred method.</p>
  </form>;
}

export default function CmsPageRenderer({ page, media }: Props) {
  return <main id="main-content" className="cms-page">
    {page.sections.map((section) => {
      const type = section.type.toLowerCase();
      const cards = section.cards || [];
      if (type === 'hero banner' || type === 'contact section') {
        return <section className="page-hero cms-hero" key={section.id}>
          <div className="section-wrap">
            <p className="eyebrow">CREATIVHANDS / {page.name.toUpperCase()}</p>
            <h1>{section.title}</h1>
            <p>{section.body}</p>
            <Media path={section.mediaPath} media={media} />
          </div>
        </section>;
      }
      if (type === 'image with text') {
        return <section className="community-section cms-image-text" key={section.id}>
          <div className="section-wrap community-inner">
            <div className="community-visual"><Media path={section.mediaPath} media={media} /><span className="visual-tag">CREATIVHANDS / FEATURE</span></div>
            <div className="community-copy"><p className="eyebrow">CREATIVE PARTNERSHIP</p><h2>{section.title}</h2><p>{section.body}</p></div>
          </div>
        </section>;
      }
      if (type === 'service cards' || type === 'testimonials') {
        return <section className="section-wrap page-content cms-card-section" key={section.id}>
          <div className="section-kicker">CREATIVHANDS / {page.name.toUpperCase()}</div>
          <h2>{section.title}</h2><p className="large-copy">{section.body}</p>
          <div className="capability-grid">
            {cards.map((card, index) => <article className="capability" key={card.id}>
              <span>{String(index + 1).padStart(2, '0')}</span><Media path={card.mediaPath} media={media} />
              <div className="cap-icon">✳</div><h3>{card.title}</h3><p>{card.body}</p>
            </article>)}
          </div>
          <Media path={section.mediaPath} media={media} />
        </section>;
      }
      if (type === 'portfolio grid') {
        return <section className="section-wrap page-content cms-portfolio" key={section.id}>
          <div className="section-kicker">SELECTED WORK</div><h2>{section.title}</h2><p className="large-copy">{section.body}</p>
          <div className="cms-portfolio-grid">{cards.map((card) => <article className="cms-portfolio-card" key={card.id}>
            <Media path={card.mediaPath} media={media} /><h3>{card.title}</h3><p>{card.body}</p>
          </article>)}</div>
          <Media path={section.mediaPath} media={media} />
        </section>;
      }
      if (type === 'call-to-action banner') {
        return <section className="feature-band cms-cta" key={section.id}>
          <div className="section-wrap feature-inner"><div><p className="eyebrow">READY WHEN YOU ARE</p><h2>{section.title}</h2></div><p>{section.body}</p><a className="button button-outline" href="/contact/">Start a project ↗</a></div>
          <Media path={section.mediaPath} media={media} />
        </section>;
      }
      if (type === 'contact section') {
        return <section className="section-wrap page-content cms-contact" key={section.id}>
          <div className="contact-grid"><aside className="contact-aside"><h2>{section.title}</h2><p>{section.body}</p><div className="contact-detail"><small>WHATSAPP ENQUIRIES</small><a href="https://wa.me/message/4OYE4UEKFTS4N1" target="_blank" rel="noreferrer">Message CreativHands ↗</a></div></aside><EnquiryForm /></div>
        </section>;
      }
      return <section className="section-wrap page-content cms-text-section" key={section.id}>
        <div className="section-kicker">CREATIVHANDS / {page.name.toUpperCase()}</div><h2>{section.title}</h2><p className="large-copy">{section.body}</p><Media path={section.mediaPath} media={media} />
        {cards.length > 0 && <div className="cms-portfolio-grid">{cards.map((card) => <article className="cms-portfolio-card" key={card.id}><Media path={card.mediaPath} media={media} /><h3>{card.title}</h3><p>{card.body}</p></article>)}</div>}
      </section>;
    })}
  </main>;
}
