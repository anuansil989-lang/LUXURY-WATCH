import React, { useEffect, useState } from 'react';
import { ArrowRight, Instagram, Facebook } from 'lucide-react';
import { BRAND, SIGNATURE_COLLECTION } from '../data/collection';
import { BrandMark } from './BrandMark';

const INITIAL_FORM = {
  name: '',
  email: '',
  interest: 'Private Consultation',
  message: '',
};

export function ContactFooter({ preselectedInterest, onNavigate }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedInterest) {
      setForm((prev) => ({ ...prev, interest: preselectedInterest }));
      setSubmitted(false);
    }
  }, [preselectedInterest]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim()) {
      nextErrors.message = 'Please share a brief note about your inquiry.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <>
      <section
        id="contact"
        className="contact"
        aria-label="Private Concierge Contact"
      >
        <div className="container">
          <div className="contact__grid">
            <div className="reveal">
              <span className="eyebrow">Private Concierge</span>
              <h2 className="serif-display contact__title">
                Begin A <em>Conversation.</em>
              </h2>
              <p className="body-editorial contact__desc">
                For private viewing inquiries, collection details, or bespoke
                guidance, leave your message with our discreet client advisory.
              </p>

              <div className="contact__details">
                <div className="contact__detail-row">
                  <span className="contact__detail-label">Email</span>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="contact__detail-val"
                  >
                    {BRAND.email}
                  </a>
                </div>

                <div className="contact__detail-row">
                  <span className="contact__detail-label">Telephone</span>
                  <a href="tel:+41000000000" className="contact__detail-val">
                    {BRAND.phone}
                  </a>
                </div>
              </div>

              <div className="contact__socials" aria-label="Social media">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="contact__social-link"
                >
                  <Instagram size={14} strokeWidth={1.5} />
                  <span>Instagram</span>
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="contact__social-link"
                >
                  <Facebook size={14} strokeWidth={1.5} />
                  <span>Facebook</span>
                </a>
              </div>
            </div>

            <div className="reveal reveal-delay-1">
              {submitted ? (
                <div className="form-success" role="status" aria-live="polite">
                  <div className="form-success__title">Inquiry Received</div>
                  <p className="form-success__text">
                    Thank you, {form.name}. Your note regarding{' '}
                    <span style={{ color: '#C6A15B' }}>{form.interest}</span> has
                    been recorded. Our concierge will respond privately.
                  </p>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      setForm(INITIAL_FORM);
                      setSubmitted(false);
                    }}
                  >
                    <span>Send Another Inquiry</span>
                  </button>
                </div>
              ) : (
                <form
                  className="contact-form"
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="contact-name" className="form-label">
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        className="form-input"
                        placeholder="Your name"
                        value={form.name}
                        onChange={handleChange}
                      />
                      {errors.name && (
                        <span className="form-error">{errors.name}</span>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="contact-email" className="form-label">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        className="form-input"
                        placeholder={BRAND.email}
                        value={form.email}
                        onChange={handleChange}
                      />
                      {errors.email && (
                        <span className="form-error">{errors.email}</span>
                      )}
                    </div>
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-interest" className="form-label">
                      Subject / Timepiece
                    </label>
                    <select
                      id="contact-interest"
                      name="interest"
                      className="form-select"
                      value={form.interest}
                      onChange={handleChange}
                    >
                      <option value="Private Consultation">
                        Private Consultation
                      </option>
                      {SIGNATURE_COLLECTION.map((watch) => (
                        <option key={watch.id} value={watch.name}>
                          {watch.name} ({watch.ref})
                        </option>
                      ))}
                      <option value="Press & Editorial">
                        Press &amp; Editorial
                      </option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-message" className="form-label">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      className="form-textarea"
                      placeholder="Tell us about your preferred timepiece or private viewing inquiry..."
                      value={form.message}
                      onChange={handleChange}
                    />
                    {errors.message && (
                      <span className="form-error">{errors.message}</span>
                    )}
                  </div>

                  <div>
                    <button
                      type="submit"
                      className="btn-primary"
                      data-cursor="SEND"
                    >
                      <span>Send Private Inquiry</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer__top">
            <a
              href="#home"
              className="footer__logo"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              aria-label="LUXURY WATCH Home"
            >
              <BrandMark />
              <span className="footer__logo-text">{BRAND.name}</span>
            </a>

            <nav className="footer__nav" aria-label="Footer Navigation">
              {[
                { id: 'home', label: 'Home' },
                { id: 'collections', label: 'Collections' },
                { id: 'story', label: 'Our Story' },
                { id: 'craftsmanship', label: 'Craftsmanship' },
                { id: 'contact', label: 'Contact' },
              ].map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="footer__nav-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.id);
                  }}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer__bottom">
            <p className="footer__signature">{BRAND.footerLine}</p>
            <p className="footer__note">Swiss-Inspired Precision</p>
          </div>
        </div>
      </footer>
    </>
  );
}
