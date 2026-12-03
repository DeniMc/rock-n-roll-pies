import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMail, FiPhone } from 'react-icons/fi';
import { FaInstagram } from 'react-icons/fa';
import Reveal from '../../components/Reveal';
import usePageTitle from '../../hooks/usePageTitle';
import { site } from '../../data/site';
import './Contact.css';

const EMPTY = { name: '', email: '', phone: '', message: '' };

export default function Contact() {
  usePageTitle('Contact');
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle'); // idle | sending | error

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const response = await fetch(site.formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error(`Formspree responded ${response.status}`);
      setForm(EMPTY);
      navigate('/success');
    } catch {
      setStatus('error');
    }
  };

  const sending = status === 'sending';

  return (
    <div className="page contact">
      <header className="page-header">
        <div className="container">
          <p className="kicker">Pop-ups, parties &amp; pie talk</p>
          <h1>
            Get in <span>touch</span>
          </h1>
          <p className="lede">
            Want us to take over your bar, cater your party or bring pies to your festival? Drop us a line and we&apos;ll
            get back to you ASAP.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container contact__grid">
          <Reveal as="aside" className="contact__info">
            <h2 className="display">Backstage pass</h2>
            <ul>
              <li>
                <FiPhone aria-hidden="true" />
                <a href={site.phoneHref}>{site.phone}</a>
              </li>
              <li>
                <FiMail aria-hidden="true" />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <FaInstagram aria-hidden="true" />
                <a href={site.instagram} target="_blank" rel="noreferrer">
                  Rock &apos;n&apos; Roll Pies on Instagram
                </a>
              </li>
            </ul>
            <p className="contact__note marker">Based in Berlin, ready to tour.</p>
          </Reveal>

          <Reveal as="form" className="contact__form" onSubmit={handleSubmit} delay={120}>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" autoComplete="name" required placeholder="Pie Lover" value={form.name} onChange={update} />
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="humble@pie.com"
                  value={form.email}
                  onChange={update}
                />
              </div>
              <div className="field">
                <label htmlFor="phone">
                  Phone <span>(optional)</span>
                </label>
                <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+49 …" value={form.phone} onChange={update} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="6"
                required
                placeholder="Dear Rock 'n' Roll Pie Kitchen…"
                value={form.message}
                onChange={update}
              />
            </div>

            {status === 'error' && (
              <p className="contact__error" role="alert">
                Something went wrong sending that. Please try again, or email us at{' '}
                <a href={`mailto:${site.email}`}>{site.email}</a>.
              </p>
            )}

            <button type="submit" className="btn contact__submit" disabled={sending}>
              {sending ? 'Sending…' : 'Send message'}
            </button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
