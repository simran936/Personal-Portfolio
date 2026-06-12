import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import toast from 'react-hot-toast';
import { FadeUp } from '../ui/AnimatedText.jsx';
import { personalInfo } from '../../data/resume.js';




const EMAILJS_SERVICE_ID = 'service_quxfry9';
const EMAILJS_TEMPLATE_ID = 'template_vw36o2c';
const EMAILJS_PUBLIC_KEY = 'neztweWUW8RVhz0fl';

export default function Contact() {
  const formRef = useRef(null);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [focused, setFocused] = useState(null);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email format';
    if (!form.message.trim()) e.message = 'Message is required';
    else if (form.message.trim().length < 10) e.message = 'Message must be at least 10 characters';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(err => ({ ...err, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return; }

    setSending(true);
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY);
      toast.success('Message sent! I\'ll get back to you soon.', {
        style: { background: '#0d0d1a', color: '#f0f0f8', border: '1px solid rgba(167,139,250,0.3)' },
        iconTheme: { primary: '#a78bfa', secondary: '#080810' },
      });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      toast.error('Failed to send. Please email me directly.', {
        style: { background: '#0d0d1a', color: '#f0f0f8', border: '1px solid rgba(244,114,182,0.3)' },
      });
    } finally {
      setSending(false);
    }
  };

  const inputStyle = (field) => ({
    width: '100%', padding: '14px 16px',
    background: focused === field ? 'rgba(167,139,250,0.05)' : 'rgba(255,255,255,0.02)',
    border: `1px solid ${errors[field] ? '#f472b6' : focused === field ? 'rgba(167,139,250,0.5)' : 'rgba(255,255,255,0.07)'}`,
    borderRadius: 12, outline: 'none',
    color: 'var(--text-primary)', fontSize: 14, fontFamily: 'var(--font-body)',
    transition: 'background 0.2s, border-color 0.2s',
    boxSizing: 'border-box',
  });

  return (
    <section id="contact" className="section" style={{ background: 'linear-gradient(to bottom, transparent, rgba(167,139,250,0.03), transparent)' }}>
      <div className="container">
        <FadeUp style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>Contact</div>
          <h2 className="section-title" style={{ textAlign: 'center' }}>
            Let's <span className="gradient-text">Work Together</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 440, margin: '0 auto', fontSize: 15 }}>
            Open to new opportunities, freelance work, and interesting collaborations. Let's build something great.
          </p>
        </FadeUp>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 48 }}>
          {/* Contact info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {[
              { icon: '✉️', label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
              { icon: '📍', label: 'Location', value: personalInfo.location, href: null },
              { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/simran-sahani', href: 'https://www.linkedin.com/in/simran-sahani/' },
              { icon: '⌨️', label: 'GitHub', value: 'github.com/simransahani', href: personalInfo.github },
            ].map((item, i) => (
              <motion.a
                key={i}
                href={item.href || '#'}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ x: 4, borderColor: 'rgba(167,139,250,0.3)' }}
                style={{
                  display: 'flex', gap: 16, alignItems: 'center',
                  padding: '18px 20px',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 14,
                  textDecoration: 'none',
                  transition: 'transform 0.2s, border-color 0.2s',
                  cursor: 'pointer',
                }}
              >
                <span style={{ fontSize: 20 }}>{item.icon}</span>
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 2 }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize: 14, color: 'var(--text-primary)', fontWeight: 500 }}>{item.value}</div>
                </div>
              </motion.a>
            ))}

            {/* Resume download */}
            <motion.a
              href="/Resume_.pdf"
              download="Resume_.pdf"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                padding: '16px',
                background: 'linear-gradient(135deg, rgba(167,139,250,0.15), rgba(56,189,248,0.15))',
                border: '1px solid rgba(167,139,250,0.3)',
                borderRadius: 14,
                color: 'var(--text-primary)',
                textDecoration: 'none',
                fontWeight: 600, fontSize: 14,
                transition: 'background 0.2s',
                cursor: 'none',
                marginTop: 4,
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download Resume
            </motion.a>
          </div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{
              padding: '36px',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 24,
            }}
          >
            <form ref={formRef} onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.1em', display: 'block', marginBottom: 8 }}>
                    NAME *
                  </label>
                  <input name="name" value={form.name} onChange={handleChange} onFocus={() => setFocused('name')} onBlur={() => setFocused(null)} placeholder="Jane Smith" style={inputStyle('name')} />
                  {errors.name && <div style={{ fontSize: 12, color: '#f472b6', marginTop: 4 }}>{errors.name}</div>}
                </div>
                <div>
                  <label style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.1em', display: 'block', marginBottom: 8 }}>
                    EMAIL *
                  </label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} onFocus={() => setFocused('email')} onBlur={() => setFocused(null)} placeholder="jane@company.com" style={inputStyle('email')} />
                  {errors.email && <div style={{ fontSize: 12, color: '#f472b6', marginTop: 4 }}>{errors.email}</div>}
                </div>
              </div>

              <div>
                <label style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.1em', display: 'block', marginBottom: 8 }}>
                  SUBJECT
                </label>
                <input name="subject" value={form.subject} onChange={handleChange} onFocus={() => setFocused('subject')} onBlur={() => setFocused(null)} placeholder="Job Opportunity / Collaboration" style={inputStyle('subject')} />
              </div>

              <div>
                <label style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.1em', display: 'block', marginBottom: 8 }}>
                  MESSAGE *
                </label>
                <textarea name="message" value={form.message} onChange={handleChange} onFocus={() => setFocused('message')} onBlur={() => setFocused(null)} placeholder="Tell me about the opportunity..." rows={5} style={{ ...inputStyle('message'), resize: 'vertical', minHeight: 120 }} />
                {errors.message && <div style={{ fontSize: 12, color: '#f472b6', marginTop: 4 }}>{errors.message}</div>}
              </div>

              <motion.button
                type="submit"
                disabled={sending}
                whileHover={!sending ? { scale: 1.02 } : {}}
                whileTap={!sending ? { scale: 0.98 } : {}}
                style={{
                  padding: '16px',
                  background: sending ? 'rgba(167,139,250,0.3)' : 'linear-gradient(135deg, #a78bfa, #38bdf8)',
                  border: 'none',
                  borderRadius: 12,
                  color: 'white',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 600,
                  fontSize: 15,
                  cursor: sending ? 'wait' : 'none',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                  transition: 'background 0.2s',
                }}
              >



                {sending ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      style={{ width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%' }}
                    />
                    Sending...
                  </>
                ) : (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
      <style>{`
        @media(max-width:768px){
          #contact .container > div:last-child { grid-template-columns: 1fr !important; }
          #contact form > div:first-child { grid-template-columns: 1fr !important; }
        }
        #contact input::placeholder, #contact textarea::placeholder { color: var(--text-muted); }
      `}</style>
    </section>
  );
}
