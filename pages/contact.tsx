import { useState, FormEvent } from 'react';
import SiteShell from '../components/SiteShell';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [draftMessage, setDraftMessage] = useState('');
  function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const service = String(data.get('service') || '').trim();
    const budget = String(data.get('budget') || '').trim();
    const whatsapp = String(data.get('whatsapp') || '').trim();
    const returnContact = String(data.get('returnContact') || '').trim();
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
      '\nWhatsApp number: ' +
      (whatsapp || 'Not provided') +
      '\nPreferred return contact: ' +
      (returnContact || 'No preference') +
      '\nProject brief: ' +
      brief;
    setError('');
    setSent(true);
    const destination = 'https://wa.me/message/4OYE4UEKFTS4N1';
    setWhatsappUrl(destination);
    setDraftMessage(message);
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
                  <label htmlFor="whatsapp">WHATSAPP NUMBER</label>
                  <input
                    id="whatsapp"
                    name="whatsapp"
                    type="tel"
                    placeholder="e.g. +234 801 234 5678 (include country code)"
                    autoComplete="tel"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="returnContact">HOW SHOULD WE CONTACT YOU BACK?</label>
                  <select id="returnContact" name="returnContact" defaultValue="">
                    <option value="">Select how you would like us to reach you</option>
                    <option value="WhatsApp">WhatsApp message</option>
                    <option value="Phone call">Phone call</option>
                    <option value="Email">Email</option>
                    <option value="No preference">No preference</option>
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="service">WHAT DO YOU NEED? *</label>
                  <select id="service" name="service" required defaultValue="">
                    <option value="" disabled>
                      Select a service
                    </option>
                    <option>Brand strategy & identity</option>
                    <option>Brand applications</option>
                    <option>Website design</option>
                    <option>E-commerce website</option>
                    <option>Graphic design</option>
                    <option>Video & content editing</option>
                    <option>Social media management</option>
                    <option>Social media advertising</option>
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
                  WhatsApp should open your CreativHands chat. The short link does not support a per-enquiry message parameter, so copy the draft below and paste it into WhatsApp before sending.
                  <br /><a href={whatsappUrl} target="_blank" rel="noreferrer">Open WhatsApp chat ↗</a>
                  <label className="draft-label" htmlFor="whatsapp-draft">YOUR ENQUIRY MESSAGE</label>
                  <textarea id="whatsapp-draft" className="whatsapp-draft" readOnly value={draftMessage} rows={7} onFocus={(event) => event.currentTarget.select()} />
                  <button className="button button-gold copy-draft" type="button" onClick={() => navigator.clipboard?.writeText(draftMessage).catch(() => {})}>Copy enquiry text</button>
                </div>
              )}
              <p className="form-note">
                Submitting opens your CreativHands WhatsApp chat and prepares your enquiry text for you to copy and send.
                Your message is only sent when you press Send in WhatsApp.
              </p>
            </form>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
