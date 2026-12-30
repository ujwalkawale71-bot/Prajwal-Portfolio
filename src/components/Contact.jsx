import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { PROFILE } from '../data/portfolioData';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'mailto' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (status === 'error' || status === 'success' || status === 'mailto') {
      setStatus('idle');
      setErrorMessage('');
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const openMailClient = () => {
    const mailSubject = encodeURIComponent(
      formState.subject || `Portfolio Inquiry from ${formState.name}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    const payload = {
      name: formState.name.trim(),
      email: formState.email.trim(),
      subject: formState.subject.trim(),
      message: formState.message.trim(),
    };

    if (!payload.name || !payload.email || !payload.subject || !payload.message) {
      setStatus('error');
      setErrorMessage('Please fill in all fields before submitting.');
      return;
    }

    if (isSupabaseConfigured && supabase) {
      setStatus('submitting');
      try {
        const { error } = await supabase.from('contact_messages').insert([payload]);
        if (error) throw error;

        setStatus('success');
        setFormState({ name: '', email: '', subject: '', message: '' });
        return;
      } catch (err) {
        setStatus('error');
        setErrorMessage(
          err?.message ||
            'Unable to submit right now. Please try emailing directly.'
        );
        return;
      }
    }

    // Fallback to mailto when Supabase environment variables are not configured
    setStatus('mailto');
    openMailClient();
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-pure">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sectionNum="08"
          eyebrow="Get In Touch"
          title="Contact &amp; Professional Connections"
          subtitle="Open to entry-level analytical roles, internships, research assistantships, Ph.D. inquiries, and academic collaborations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact Information & Social Placeholders */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="bg-surface border border-hairline rounded-3xl p-6 sm:p-8 space-y-5">
              <div>
                <h3 className="font-display font-bold text-xl text-navy">{PROFILE.name}</h3>
                <p className="text-sm text-navy/65 mt-1">{PROFILE.designation}</p>
              </div>

              <div className="space-y-3.5 pt-2">
                {/* Email */}
                <div className="flex items-start justify-between gap-3 bg-pure border border-hairline rounded-2xl p-4">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-start gap-3 group min-w-0"
                  >
                    <div className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center text-royal shrink-0 group-hover:bg-royal group-hover:text-pure transition-colors">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-xs font-semibold uppercase tracking-wider text-navy/55">
                        Email
                      </span>
                      <span className="block text-sm font-semibold text-navy group-hover:text-royal transition-colors break-all">
                        {PROFILE.email}
                      </span>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="p-2 rounded-lg text-navy/55 hover:text-royal hover:bg-surface transition-colors shrink-0"
                    title="Copy email"
                  >
                    {copiedEmail ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <a
                  href={PROFILE.phoneHref}
                  className="flex items-start gap-3 bg-pure border border-hairline rounded-2xl p-4 group hover:border-royal/35 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center text-royal shrink-0 group-hover:bg-royal group-hover:text-pure transition-colors">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-navy/55">
                      Phone
                    </span>
                    <span className="block text-sm font-semibold text-navy group-hover:text-royal transition-colors">
                      {PROFILE.phone}
                    </span>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-start gap-3 bg-pure border border-hairline rounded-2xl p-4">
                  <div className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center text-royal shrink-0">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-navy/55">
                      Location
                    </span>
                    <span className="block text-sm font-semibold text-navy">
                      {PROFILE.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Verified LinkedIn Profile Link */}
              <div className="pt-2">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Prajwal Arun Kawale's LinkedIn profile in a new tab"
                  className="group flex items-center justify-between gap-2 rounded-xl bg-pure border border-hairline px-4 py-3 text-navy/70 cursor-pointer hover:border-royal/40 hover:bg-surface/60 hover:shadow-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Linkedin
                      className="w-4 h-4 text-royal shrink-0 transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-navy group-hover:text-royal transition-colors">
                        LinkedIn
                      </span>
                      <span className="block text-[11px] text-navy/55 truncate">
                        View LinkedIn profile
                      </span>
                    </div>
                  </div>
                  <ExternalLink
                    className="w-3.5 h-3.5 text-navy/40 group-hover:text-royal transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </div>

              {/* Download Resume CTA */}
              <a
                href={PROFILE.resumeFile}
                download="Prajwal_Arun_Kawale_Resume_2026.pdf"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-navy text-pure text-sm font-semibold hover:bg-royal transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Curriculum Vitae (PDF)</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 bg-pure border border-hairline rounded-3xl p-6 sm:p-9 shadow-card"
          >
            <h3 className="font-display font-bold text-xl text-navy">Send a Direct Message</h3>
            <p className="mt-1.5 text-sm text-navy/65 leading-relaxed">
              Recruiters, professors, and collaborators are welcome to reach out regarding
              entry-level opportunities, research discussions, or academic inquiries.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-navy/70 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Dr. / Prof. / Recruiter Name"
                    className="w-full rounded-xl border border-hairline bg-surface/50 px-4 py-3 text-sm text-navy placeholder:text-navy/40 focus:bg-pure focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/15 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-navy/70 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="name@institution.edu"
                    className="w-full rounded-xl border border-hairline bg-surface/50 px-4 py-3 text-sm text-navy placeholder:text-navy/40 focus:bg-pure focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/15 transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-navy/70 mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formState.subject}
                  onChange={handleChange}
                  placeholder="Research Inquiry / Academic Opportunity / Role Discussion"
                  className="w-full rounded-xl border border-hairline bg-surface/50 px-4 py-3 text-sm text-navy placeholder:text-navy/40 focus:bg-pure focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/15 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-navy/70 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full rounded-xl border border-hairline bg-surface/50 px-4 py-3 text-sm text-navy placeholder:text-navy/40 focus:bg-pure focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/15 transition-all resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-royal text-pure text-sm font-semibold shadow-glow hover:bg-navy disabled:opacity-60 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {status === 'submitting'
                      ? 'Sending Message...'
                      : isSupabaseConfigured
                        ? 'Send Message'
                        : 'Compose Email'}
                  </span>
                </button>

                <span className="text-xs text-navy/55">
                  {isSupabaseConfigured
                    ? `Or email directly at ${PROFILE.email}`
                    : `Opens your default email client addressed to ${PROFILE.email}`}
                </span>
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="rounded-xl bg-surface border border-royal/30 px-4 py-3 text-sm text-navy flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-royal shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Thank you for reaching out. Your message has been received and saved securely.
                  </span>
                </div>
              )}

              {status === 'mailto' && (
                <div
                  role="status"
                  className="rounded-xl bg-surface border border-royal/30 px-4 py-3 text-sm text-navy flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-royal shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Email draft prepared for{' '}
                    <strong className="font-semibold">{PROFILE.email}</strong>. If your mail app
                    did not open automatically, you can email directly or use the copy button on the
                    left.
                  </span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-900 flex items-start gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1.5">
                    <p>{errorMessage}</p>
                    <button
                      type="button"
                      onClick={openMailClient}
                      className="text-xs font-semibold text-royal hover:underline"
                    >
                      Open default email client instead →
                    </button>
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
