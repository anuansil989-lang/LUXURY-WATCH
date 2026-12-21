import React, { useEffect, useState } from 'react';
import {
  Mail,
  MapPin,
  Phone,
  Clock,
  Check,
  Instagram,
  Youtube,
  Linkedin,
  Globe,
  ArrowRight,
} from 'lucide-react';
import { WATCHES } from '../data/watches';
import { useReveal } from '../hooks/useReveal';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  watchModel: WATCHES[0].modelTitle,
  inquiryType: 'Private Viewing',
  message: '',
};

export function ContactPage({ prefilledWatch }) {
  const [form, setForm] = useState({
    ...INITIAL_FORM,
    watchModel: prefilledWatch || INITIAL_FORM.watchModel,
  });
  const [errors, setErrors] = useState({});
  const [submittedRef, setSubmittedRef] = useState('');

  useEffect(() => {
    if (prefilledWatch) {
      setForm((prev) => ({ ...prev, watchModel: prefilledWatch }));
    }
  }, [prefilledWatch]);

  useReveal('contact');

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief note (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const refCode = `LW-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);
  };

  const handleReset = () => {
    setSubmittedRef('');
    setForm(INITIAL_FORM);
    setErrors({});
  };

  return (
    <div className="page-transition">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero__inner">
            <span className="eyebrow">Private Concierge</span>
            <h1 className="heading-xl page-hero__title">Contact The Maison</h1>
            <p className="page-hero__desc">
              Arrange a private salon viewing, request timepiece availability, or
              speak directly with our Geneva collector advisory team.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* LEFT: SALON INFO & SOCIALS */}
            <div className="reveal">
              <span className="eyebrow">Direct Channels</span>
              <h2 className="heading-md" style={{ marginTop: 14 }}>
                At Your Service Worldwide
              </h2>

              <div className="contact-info-list">
                <div className="contact-info-item">
                  <Mail className="contact-info-item__icon" size={20} strokeWidth={1.4} />
                  <div>
                    <div className="contact-info-item__label">Concierge Email</div>
                    <div className="contact-info-item__value">
                      concierge@luxurywatch.ch
                    </div>
                    <div className="contact-info-item__sub">
                      Typical response within one business day
                    </div>
                  </div>
                </div>

                <div className="contact-info-item">
                  <Phone className="contact-info-item__icon" size={20} strokeWidth={1.4} />
                  <div>
                    <div className="contact-info-item__label">Private Line</div>
                    <div className="contact-info-item__value">
                      +41 22 555 18 94
                    </div>
                    <div className="contact-info-item__sub">
                      Dedicated Geneva Advisory Desk
                    </div>
                  </div>
                </div>

                <div className="contact-info-item">
                  <MapPin className="contact-info-item__icon" size={20} strokeWidth={1.4} />
                  <div>
                    <div className="contact-info-item__label">Flagship Salon</div>
                    <div className="contact-info-item__value">
                      Rue du Rhône 42, 1204 Geneva
                    </div>
                    <div className="contact-info-item__sub">
                      Switzerland · Private suites available
                    </div>
                  </div>
                </div>

                <div className="contact-info-item">
                  <Clock className="contact-info-item__icon" size={20} strokeWidth={1.4} />
                  <div>
                    <div className="contact-info-item__label">Salon Hours</div>
                    <div className="contact-info-item__value">
                      Mon – Sat · 10:00 – 19:00 CET
                    </div>
                    <div className="contact-info-item__sub">
                      Sundays strictly by private appointment
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 32 }}>
                <div className="contact-info-item__label">Follow The Maison</div>
                <div className="social-row">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="social-btn"
                    aria-label="Instagram"
                  >
                    <Instagram size={18} strokeWidth={1.4} />
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noreferrer"
                    className="social-btn"
                    aria-label="YouTube"
                  >
                    <Youtube size={18} strokeWidth={1.4} />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="social-btn"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={18} strokeWidth={1.4} />
                  </a>
                  <a
                    href="#top"
                    onClick={(e) => e.preventDefault()}
                    className="social-btn"
                    aria-label="Global Boutiques"
                  >
                    <Globe size={18} strokeWidth={1.4} />
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT: VALIDATED CONCIERGE FORM */}
            <div className="contact-form-card reveal reveal-delay-1">
              {submittedRef ? (
                <div className="form-success">
                  <div className="form-success__icon">
                    <Check size={26} />
                  </div>
                  <h3 className="heading-md">Inquiry Received</h3>
                  <p
                    className="text-muted"
                    style={{ maxWidth: 420, margin: '14px auto 0', fontSize: '0.94rem' }}
                  >
                    Thank you, {form.fullName}. A senior client director will
                    contact you discreetly regarding{' '}
                    <span className="text-gold-light">{form.watchModel}</span>.
                  </p>
                  <div className="form-success__ref">
                    Reference: {submittedRef}
                  </div>
                  <button className="btn-outline-gold" onClick={handleReset}>
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <span className="eyebrow">Private Correspondence</span>
                  <h3 className="heading-md" style={{ marginTop: 12, marginBottom: 28 }}>
                    Personal Consultation
                  </h3>

                  <div className="form-grid">
                    <div className="form-field">
                      <label htmlFor="fullName" className="form-label">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        className={`form-input ${errors.fullName ? 'form-input--error' : ''}`}
                        placeholder="Alexander Vance"
                        value={form.fullName}
                        onChange={handleChange('fullName')}
                      />
                      {errors.fullName && (
                        <span className="form-error">{errors.fullName}</span>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="email" className="form-label">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                        placeholder="name@domain.com"
                        value={form.email}
                        onChange={handleChange('email')}
                      />
                      {errors.email && (
                        <span className="form-error">{errors.email}</span>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="phone" className="form-label">
                        Telephone (Optional)
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        className="form-input"
                        placeholder="+41 22 000 00 00"
                        value={form.phone}
                        onChange={handleChange('phone')}
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="inquiryType" className="form-label">
                        Inquiry Type
                      </label>
                      <select
                        id="inquiryType"
                        className="form-select"
                        value={form.inquiryType}
                        onChange={handleChange('inquiryType')}
                      >
                        <option value="Private Viewing">Private Viewing</option>
                        <option value="Allocation Request">Allocation Request</option>
                        <option value="Bespoke Commission">Bespoke Commission</option>
                        <option value="After-Sales Care">After-Sales Care</option>
                        <option value="Press & Archive">Press &amp; Archive</option>
                      </select>
                    </div>

                    <div className="form-field form-field--full">
                      <label htmlFor="watchModel" className="form-label">
                        Timepiece of Interest
                      </label>
                      <select
                        id="watchModel"
                        className="form-select"
                        value={form.watchModel}
                        onChange={handleChange('watchModel')}
                      >
                        {WATCHES.map((w) => (
                          <option key={w.id} value={w.modelTitle}>
                            {w.modelTitle} ({w.reference}) — {w.priceFormatted}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-field form-field--full">
                      <label htmlFor="message" className="form-label">
                        Your Message *
                      </label>
                      <textarea
                        id="message"
                        className={`form-textarea ${errors.message ? 'form-textarea--error' : ''}`}
                        placeholder="Share preferred salon location, viewing dates, or specific collector questions..."
                        value={form.message}
                        onChange={handleChange('message')}
                      />
                      {errors.message && (
                        <span className="form-error">{errors.message}</span>
                      )}
                    </div>

                    <div className="form-field form-field--full" style={{ marginTop: 8 }}>
                      <button type="submit" className="btn-gold">
                        Send Private Inquiry
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
