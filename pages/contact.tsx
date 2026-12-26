import { useState, FormEvent } from 'react';
import SiteShell from '../components/SiteShell';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const service = String(data.get('service') || '').trim();
    const budget = String(data.get('budget') || '').trim();
    const brief = String(data.get('brief') || '').trim();
    if (!name || !email || !service || !brief) {
      setError('Please complete your name, email, service and project brief.');
      return;
    }
    const message =
      'Hello CreativHands, I would like to make a project enquiry.\n\nName: ' +
      name +
      '\nEmail: ' +
      email +
      '\nService: ' +
      service +
      '\nBudget: ' +
      (budget || 'Not specified') +
      '\nProject brief: ' +
      brief;
    setError('');
    setSent(true);
    const destination =
      'https://wa.me/message/4OYE4UEKFTS4N1?text=' +
      encodeURIComponent(message);
    setWhatsappUrl(destination);
    window.open(
      destination,
      '_blank',
      'noopener,noreferrer'
    );
  }
  return (
    <SiteShell active="Contact">
      <main>
        <section className="page-hero">
          <div className="section-wrap">
            <p className="eyebrow">06 / START A CONVERSATION</p>
            <h1>
              Have a project
              <br />
              <em>in mind?</em>
            </h1>
            <p>
              Tell us what you're building, improving or imagining. Let's
              explore the right next step.
            </p>
          </div>
        </section>
        <section className="section-wrap page-content">
          <div className="contact-grid">
            <aside className="contact-aside">
              <h2>
                Let's make
                <br />
                something matter.
              </h2>
              <p>
                Share a little about your business and what you need. We'll
                continue the conversation on WhatsApp.
              </p>
              <div className="contact-detail">
                <small>WHATSAPP ENQUIRIES</small>
                <a
                  href="https://wa.me/message/4OYE4UEKFTS4N1"
                  target="_blank"
                  rel="noreferrer"
                >
                  Message CreativHands ↗
                </a>
              </div>
              <div className="contact-detail">
                <small>FOLLOW THE STUDIO</small>
                <a
                  href="https://instagram.com/creativhandsstudio"
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram @creativhandsstudio ↗
                </a>
                <br />
                <a
                  href="https://www.tiktok.com/@creativhandsstudio"
                  target="_blank"
                  rel="noreferrer"
                >
                  TikTok @creativhandsstudio ↗
                </a>
              </div>
            </aside>
            <form className="enquiry-form" onSubmit={submitEnquiry}>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="name">YOUR NAME *</label>
                  <input
                    id="name"
                    name="name"
                    placeholder="Full name"
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="email">EMAIL ADDRESS *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="service">WHAT DO YOU NEED? *</label>
                  <select id="service" name="service" required defaultValue="">
                    <option value="" disabled>
                      Select a service
                    </option>
                    <option>Branding & brand identity</option>
                    <option>Website design</option>
                    <option>E-commerce website</option>
                    <option>Graphic design</option>
                    <option>Video & content editing</option>
                    <option>Social media management</option>
                    <option>Digital advertising</option>
                    <option>SEO</option>
                    <option>Lead generation</option>
                    <option>Email automation</option>
                    <option>Multiple services / Not sure</option>
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="budget">PROJECT BUDGET</label>
                  <select id="budget" name="budget" defaultValue="">
                    <option value="">Select a range (optional)</option>
                    <option>Below ₦100,000</option>
                    <option>₦100,000 – ₦250,000</option>
                    <option>₦250,000 – ₦500,000</option>
                    <option>₦500,000 – ₦1,000,000</option>
                    <option>Above ₦1,000,000</option>
                    <option>Let's discuss</option>
                  </select>
                </div>
                <div className="form-field full">
                  <label htmlFor="brief">TELL US ABOUT YOUR PROJECT *</label>
                  <textarea
                    id="brief"
                    name="brief"
                    placeholder="What are you trying to achieve? Include any useful details..."
                    required
                  />
                </div>
              </div>
              <button className="button button-gold" type="submit">
                Send project enquiry <span>↗</span>
              </button>
              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}
              {sent && (
                <div className="form-success" role="status">
                  WhatsApp should open with your enquiry. Review the message and press Send to submit it to CreativHands. If it did not open, use the link below.
                  <br /><a href={whatsappUrl} target="_blank" rel="noreferrer">Open WhatsApp enquiry ↗</a>
                </div>
              )}
              <p className="form-note">
                Submitting opens WhatsApp with your enquiry details pre-filled.
                Your message is only sent when you press Send in WhatsApp.
              </p>
            </form>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
