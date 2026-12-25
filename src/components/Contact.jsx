import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { getMailtoHref, handleEmailLinkClick } from '../utils/emailLink';
import { SectionHeading } from './SectionHeading';
import { SocialLinks } from './SocialLinks';

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  message: '',
  website: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const { profile } = portfolioData;
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedName, setSubmittedName] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const nextErrors = {};
    const firstName = formData.firstName.trim();
    const lastName = formData.lastName.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!firstName) {
      nextErrors.firstName = 'Please enter your first name.';
    } else if (firstName.length > 80) {
      nextErrors.firstName = 'First name must be 80 characters or fewer.';
    }

    if (!lastName) {
      nextErrors.lastName = 'Please enter your last name.';
    } else if (lastName.length > 80) {
      nextErrors.lastName = 'Last name must be 80 characters or fewer.';
    }

    if (!email) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (message.length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    } else if (message.length > 5000) {
      nextErrors.message = 'Message must be 5000 characters or fewer.';
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          website: formData.website,
        }),
      });

      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload?.ok) {
        throw new Error(
          payload?.error || 'Unable to send your message right now. Please try again.'
        );
      }

      setSubmittedName(`${formData.firstName.trim()} ${formData.lastName.trim()}`.trim());
      setFormData(INITIAL_FORM);
    } catch (error) {
      setSubmitError(
        error instanceof Error && error.message
          ? error.message
          : 'Network error while sending message. Please try again or email directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Contact Me"
          title="Let's Connect &"
          highlight="Collaborate"
          subtitle="Open to Software Engineering internships, entry-level roles, freelance work, and remote collaboration."
        />

        <div className="contact-grid">
          <motion.div
            className="glass-card contact-info-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="availability-pill">
              <span className="availability-dot" aria-hidden="true" />
              <span>{profile.availability}</span>
            </div>

            <h3>Get in Touch with {profile.name}</h3>
            <p>
              Feel free to send a message using the form or connect directly via email, LinkedIn,
              or GitHub below.
            </p>

            <div className="contact-methods">
              <div className="contact-method-row">
                <div className="contact-method-left">
                  <a
                    href={getMailtoHref(profile.email)}
                    onClick={(event) => handleEmailLinkClick(event, profile.email)}
                    className="contact-method-icon"
                    aria-label={`Email ${profile.name} at ${profile.email}`}
                    title={profile.email}
                  >
                    <Mail size={19} />
                  </a>
                  <div>
                    <span className="contact-method-label">Email</span>
                    <a
                      href={getMailtoHref(profile.email)}
                      onClick={(event) => handleEmailLinkClick(event, profile.email)}
                      className="contact-method-value"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>
                <button type="button" className="copy-btn" onClick={handleCopyEmail}>
                  {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {profile.location ? (
                <div className="contact-method-row">
                  <div className="contact-method-left">
                    <div className="contact-method-icon" aria-hidden="true">
                      <MapPin size={19} />
                    </div>
                    <div>
                      <span className="contact-method-label">Location &amp; Availability</span>
                      <span className="contact-method-value">{profile.location}</span>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            <div className="social-row">
              <SocialLinks variant="chips" size={17} />
            </div>
          </motion.div>

          <motion.div
            className="glass-card contact-form-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {submittedName ? (
              <div className="form-success-box" role="status" aria-live="polite">
                <div className="success-icon-ring" aria-hidden="true">
                  <CheckCircle2 size={30} />
                </div>
                <h3>Message Sent Successfully!</h3>
                <p style={{ color: 'var(--text-muted)', maxWidth: '420px' }}>
                  Thank you, <strong style={{ color: 'var(--text-primary)' }}>{submittedName}</strong>.
                  Your message has been delivered directly to{' '}
                  <strong style={{ color: 'var(--accent-rose)' }}>{profile.email}</strong>. I will
                  respond as soon as possible.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '8px' }}>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => {
                      setSubmittedName('');
                      setSubmitError('');
                    }}
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  className="honeypot-field"
                  aria-hidden="true"
                />

                {submitError ? (
                  <div className="form-status-error" role="alert">
                    <AlertCircle size={18} />
                    <span>{submitError}</span>
                  </div>
                ) : null}

                <div className="form-row-two">
                  <div className="form-group">
                    <label htmlFor="contact-first-name">First Name</label>
                    <input
                      id="contact-first-name"
                      name="firstName"
                      type="text"
                      placeholder="First name"
                      className={`form-control ${errors.firstName ? 'has-error' : ''}`}
                      value={formData.firstName}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      required
                    />
                    {errors.firstName ? (
                      <span className="form-error">{errors.firstName}</span>
                    ) : null}
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-last-name">Last Name</label>
                    <input
                      id="contact-last-name"
                      name="lastName"
                      type="text"
                      placeholder="Last name"
                      className={`form-control ${errors.lastName ? 'has-error' : ''}`}
                      value={formData.lastName}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      required
                    />
                    {errors.lastName ? (
                      <span className="form-error">{errors.lastName}</span>
                    ) : null}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    className={`form-control ${errors.email ? 'has-error' : ''}`}
                    value={formData.email}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    required
                  />
                  {errors.email ? <span className="form-error">{errors.email}</span> : null}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Write your message here..."
                    className={`form-control ${errors.message ? 'has-error' : ''}`}
                    value={formData.message}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    required
                  />
                  {errors.message ? <span className="form-error">{errors.message}</span> : null}
                </div>

                <div className="form-submit-row">
                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={17} className="spin-icon" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit</span>
                        <Send size={17} />
                      </>
                    )}
                  </button>
                  <a
                    href={getMailtoHref(profile.email)}
                    onClick={(event) => handleEmailLinkClick(event, profile.email)}
                    className="btn-secondary"
                  >
                    <Mail size={16} />
                    <span>Email Directly</span>
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
