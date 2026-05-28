import { useState, useEffect } from 'react'
import './App.css'

const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string

/* ────────── DATA ────────── */
const SERVICES = [
  { icon: '🏢', title: 'Concierge Security', desc: 'Professional management of visitor access, security screening, and smooth operations.' },
  { icon: '🎪', title: 'Event Security', desc: 'Comprehensive crowd control and safety management for all event types.' },
  { icon: '🏗️', title: 'Construction Security', desc: 'Full protection of sites, materials, and equipment from theft and damage.' },
  { icon: '🎵', title: 'Concert Security', desc: 'Professional safety management for large outdoor events and gatherings.' },
  { icon: '🛡️', title: 'Site Security', desc: 'Round-the-clock protection for business and industrial facilities.' },
  { icon: '🔥', title: 'Fire Watch Security', desc: 'Continuous monitoring and rapid emergency response protocols.' },
]

const FEATURES = [
  {
    label: 'Area Under Service',
    title: 'Providing Security Across The UK',
    text: [
      'Engaging Security offers comprehensive protection throughout the United Kingdom.',
      'Our nationwide network ensures rapid deployment and consistent service quality.'
    ],
    list: ['24/7 nationwide coverage', 'Rapid deployment teams', 'Local expertise', 'Real-time incident response'],
    image: 'https://images.pexels.com/photos/374870/pexels-photo-374870.jpeg?auto=compress&cs=tinysrgb&w=800',
    dark: true,
  },
  {
    label: 'Short-Term Solutions',
    title: 'Flexible Short-Term Site Security',
    text: [
      'We provide temporary security for events, construction phases, and emergencies.',
      'Fully trained personnel available at short notice with complete equipment.'
    ],
    list: ['Flexible contract lengths', 'Immediate deployment', 'SIA licensed staff', 'Cost-effective'],
    image: 'https://images.pexels.com/photos/5699523/pexels-photo-5699523.jpeg?auto=compress&cs=tinysrgb&w=800',
    dark: false,
  },
  {
    label: 'Our Values',
    title: 'Unwavering Commitment To Safety',
    text: [
      'Safety is the foundation of everything we do.',
      'We invest in training, technology, and the wellbeing of our staff and clients.'
    ],
    list: ['ISO-aligned protocols', 'Ongoing training', 'Client-first approach', 'Transparent reporting'],
    image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800',
    dark: true,
  },
  {
    label: 'High Standards',
    title: 'Uncompromising Security Standards',
    text: [
      'Every team member is SIA licensed and thoroughly vetted.',
      'We maintain the highest standards in the industry with quarterly procedure reviews.'
    ],
    list: ['BS 7858 vetting', 'SIA licensed officers', 'Regular CPD training', 'Quarterly reviews'],
    image: 'https://images.pexels.com/photos/8369603/pexels-photo-8369603.jpeg?auto=compress&cs=tinysrgb&w=800',
    dark: false,
  },
  {
    label: 'Communication',
    title: 'Uninterrupted Communication',
    text: [
      'State-of-the-art control room with 24/7 monitoring capability.',
      'Real-time reporting, body cameras, and digital handovers for complete visibility.'
    ],
    list: ['24/7 control room', 'Body-worn cameras', 'Digital incident reports', 'Dedicated managers'],
    image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=800',
    dark: true,
  },
]

const FAQS = [
  { q: 'Are Your Security Guards Licensed?', a: 'Yes. All our security personnel are SIA licensed and have undergone thorough background checks including CRB verification, employment history, and criminal records.' },
  { q: 'What Background Checks Are Performed?', a: 'We conduct Criminal Records Bureau checks, identity verification, employment history verification, reference checks, and credit checks following the BS 7858 standard.' },
  { q: 'What Training Do Guards Undergo?', a: 'Our guards receive First Aid, Conflict Resolution, Fire Safety, Emergency Evacuation, and Legal Training, with ongoing CPD to maintain industry standards.' },
  { q: 'Are You Insured?', a: 'Yes. We carry comprehensive public liability and employer liability insurance covering all security officers and operations across all client sites.' },
  { q: 'How Do You Monitor Officers?', a: 'We use lone worker systems, supervisor checks, digital handover logs, body-worn cameras, GPS tracking, and 24/7 control room support.' },
  { q: 'Can You Provide References?', a: 'Yes. We provide client references upon request. We have successfully partnered with hundreds of businesses across multiple sectors throughout the UK.' },
  { q: 'How Are Emergencies Handled?', a: 'We have detailed emergency protocols for all scenarios. Officers assess situations quickly and contact emergency services. Our control room provides immediate backup.' },
  { q: 'Do You Provide 24/7 Support?', a: 'Yes. Our control room is staffed 365 days a year, and we have emergency out-of-hours support for urgent requirements.' },
]

const TESTIMONIALS = [
  { name: 'James Hartley', role: 'Project Director, BuildCo UK', text: 'Exceptional service protecting our construction sites for over three years. Professionalism and response times are outstanding.' },
  { name: 'Sarah Pemberton', role: 'Events Manager, Horizon Live', text: 'Outstanding work throughout our festival series. Crowd management was handled expertly with zero incidents.' },
  { name: 'Marcus Okafor', role: 'Operations Manager, TechPark', text: 'Switched providers and the difference was immediate. Reliable, well-trained officers who genuinely care.' },
  { name: 'Amanda Cole', role: 'Head of Facilities, Vantage', text: 'Their team elevated our client experience whilst maintaining excellent security standards throughout.' },
  { name: 'David Rushworth', role: 'Site Manager, Apex Dev', text: 'Rapid emergency deployment was impressive. Full team on-site within 90 minutes. Exceptional service.' },
  { name: 'Lisa Fernandez', role: 'CEO, Nexus Retail', text: 'Communication sets them apart. Real-time reports, proactive updates, fantastic account manager.' },
]

/* ────────── HOOKS ────────── */
function useScrollAnimation() {
  useEffect(() => {
    const elements = document.querySelectorAll('.animate-on-scroll')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            observer.unobserve(e.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  })
}

/* ────────── COMPONENTS ────────── */

function Navbar({ onQuoteClick }: { onQuoteClick: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    setMobileOpen(false)
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          <div className="navbar-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Engaging<span>Security</span>
          </div>
          <ul className="navbar-links">
            {[['home', 'Home'], ['about', 'About'], ['services', 'Services'], ['faq', 'FAQ'], ['contact', 'Contact']].map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} onClick={(e) => { e.preventDefault(); scrollTo(id) }}>{label}</a>
              </li>
            ))}
          </ul>
          <div className="navbar-right">
            <button className="btn-quote" onClick={onQuoteClick}>Request Quote</button>
            <div className="navbar-phone">020 8897 1452</div>
          </div>
          <button className="hamburger" onClick={() => setMobileOpen(true)} aria-label="Menu">
            <span /> <span /> <span />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <button className="mobile-close" onClick={() => setMobileOpen(false)}>✕</button>
        {[['home', 'Home'], ['about', 'About'], ['services', 'Services'], ['faq', 'FAQ'], ['contact', 'Contact']].map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); scrollTo(id) }}>{label}</a>
        ))}
        <button className="btn-quote" onClick={() => { setMobileOpen(false); onQuoteClick() }}>Request Quote</button>
      </div>
    </>
  )
}

function Hero({ onQuoteClick }: { onQuoteClick: () => void }) {
  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 1.5,
    top: Math.random() * 100,
    left: Math.random() * 100,
    delay: Math.random() * 3,
  }))

  return (
    <section className="hero" id="home">
      {particles.map((p) => (
        <div
          key={p.id}
          className="hero-particle"
          style={{
            width: p.size,
            height: p.size,
            top: `${p.top}%`,
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      <div className="hero-icon">🛡️</div>

      <h1>
        Welcome to <br />
        <strong>Reliable Security Services</strong>
        <br />
        For Businesses & Events
      </h1>

      <p className="hero-subtitle">
        Professional, highly-trained security personnel throughout the United Kingdom. We provide security for businesses, events, construction, and more.
      </p>

      <div className="hero-buttons">
        <button className="btn-primary" onClick={onQuoteClick}>Request Security Quote</button>
        <button className="btn-outline" onClick={() => window.location.href = 'tel:02088971452'}>020 8897 1452</button>
      </div>

      <div className="hero-scroll">
        <div className="scroll-indicator">
          <div className="scroll-mouse">
            <div className="scroll-dot" />
          </div>
          <span>Scroll</span>
        </div>
      </div>
    </section>
  )
}

function TrustSection() {
  return (
    <section className="trust-section" id="about">
      <div className="container">
        <div className="trust-content">
          <div className="trust-left animate-on-scroll fade-left">
            <h2>Why Clients Trust Us</h2>
            <p>
              Engaging Security brings professional security personnel throughout the United Kingdom. Our service is unmatched because we have the experience, technology, and personnel to get the job done right.
            </p>
            <h3>Why Choose Engaging Security?</h3>
            <p>
              We are the leading security provider in the industry and respond to bespoke security requests. We supply professional, dependable service and staff in a timely manner. Please get in touch for help and advice.
            </p>
            <button className="btn-learn">Learn More</button>
          </div>

          <div className="trust-right animate-on-scroll fade-right">
            <div className="stat-card">
              <span className="stat-number">25<span className="plus">+</span></span>
              <p className="stat-label">Years Protecting Businesses</p>
            </div>
            <div className="stat-card">
              <span className="stat-number">99<span className="plus">%</span></span>
              <p className="stat-label">Client Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ServicesSection() {
  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="section-header animate-on-scroll fade-up">
          <span className="section-tag">What We Offer</span>
          <h2 className="section-title">What You'll Get</h2>
          <p className="section-subtitle">We keep you safe, so you can focus on what matters.</p>
        </div>

        <div className="services-grid">
          {SERVICES.map((s, i) => (
            <div key={s.title} className="service-card animate-on-scroll fade-up" style={{ transitionDelay: `${i * 0.08}s` }}>
              <div className="service-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FeatureBlocks() {
  return (
    <>
      {FEATURES.map((f, i) => (
        <div key={i} className={`feature-block ${i % 2 === 1 ? 'reverse' : ''}`}>
          <div className="feature-image">
            <img src={f.image} alt={f.title} loading="lazy" />
          </div>
          <div className={`feature-content ${f.dark ? '' : 'light'} animate-on-scroll ${i % 2 === 1 ? 'fade-left' : 'fade-right'}`}>
            <span className="feature-label">{f.label}</span>
            <h2>{f.title}</h2>
            {f.text.map((p, j) => <p key={j}>{p}</p>)}
            <ul className="feature-list">
              {f.list.map((item, j) => <li key={j}>{item}</li>)}
            </ul>
          </div>
        </div>
      ))}
    </>
  )
}

function TestimonialsSection() {
  const doubled = [...TESTIMONIALS, ...TESTIMONIALS]

  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="section-header animate-on-scroll fade-up">
          <span className="section-tag">Client Reviews</span>
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-subtitle">Trusted by hundreds of businesses across the UK.</p>
        </div>
      </div>

      <div className="testimonials-wrapper" style={{ marginTop: '50px' }}>
        <div className="testimonials-track">
          {doubled.map((t, i) => (
            <div key={i} className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">{t.name.charAt(0)}</div>
                <div className="author-info">
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQSection() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="faq-section" id="faq">
      <div className="container">
        <div className="section-header animate-on-scroll fade-up">
          <span className="section-tag">Have Questions?</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">Everything you need to know about our services.</p>
        </div>

        <div className="faq-list">
          {FAQS.map((faq, i) => (
            <div key={i} className="faq-item animate-on-scroll fade-up" style={{ transitionDelay: `${i * 0.05}s` }}>
              <button className={`faq-question ${open === i ? 'active' : ''}`} onClick={() => setOpen(open === i ? null : i)}>
                {faq.q}
                <span className="faq-toggle">+</span>
              </button>
              <div className={`faq-answer ${open === i ? 'open' : ''}`}>
                <div className="faq-answer-text">{faq.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (!WEB3FORMS_ACCESS_KEY) {
        throw new Error('Web3Forms access key is missing. Please set VITE_WEB3FORMS_ACCESS_KEY in your .env file.')
      }

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: form.name,
          email: form.email,
          phone: form.phone || 'Not provided',
          service: form.service || 'Not selected',
          message: form.message,
          subject: `New inquiry from ${form.name}`,
        }),
      })

      const data = (await response.json()) as { success: boolean; message?: string }

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to send message. Please try again.')
      }

      setSubmitted(true)
      setForm({ name: '', email: '', phone: '', service: '', message: '' })
      setTimeout(() => setSubmitted(false), 4000)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to send message. Please try again.'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="section-header animate-on-scroll fade-up">
          <span className="section-tag">Get in Touch</span>
          <h2 className="section-title">Contact Us</h2>
          <p className="section-subtitle">Fill in the form below and a consultant will contact you within 24 hours.</p>
        </div>

        <div className="contact-wrapper animate-on-scroll fade-up">
          {error && <div className="form-error">{error}</div>}
          {submitted ? (
            <div className="form-success">
              <div className="success-icon">✓</div>
              <h3>Message Sent!</h3>
              <p>Thank you. A security consultant will contact you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name" required />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Your Email" required />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Phone Number</label>
                  <input name="phone" value={form.phone} onChange={handleChange} placeholder="Your Phone" />
                </div>
                <div className="form-group">
                  <label>Service Required</label>
                  <select name="service" value={form.service} onChange={handleChange}>
                    <option value="">Select a Service</option>
                    {SERVICES.map((s) => <option key={s.title} value={s.title}>{s.title}</option>)}
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea name="message" value={form.message} onChange={handleChange} placeholder="Your Message" required />
              </div>

              <button type="submit" className="btn-submit" disabled={loading}>
                {loading ? 'Sending...' : 'Submit'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <h3>Engaging<span>Security</span></h3>
          <p>Professional security services for businesses and events throughout the United Kingdom. Your safety is our priority.</p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            {SERVICES.map((s) => <li key={s.title}><a href="#services">{s.title}</a></li>)}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href="tel:+442088971452">020 8897 1452</a></li>
            <li><a href="mailto:info@engagingsecurity.co.uk">info@engagingsecurity.co.uk</a></li>
            <li><a href="#">London, United Kingdom</a></li>
            <li><a href="#">Mon–Fri: 9am–6pm</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Engaging Security. All rights reserved.</p>
        <p>SIA Licensed · Fully Insured · BS 7858 Compliant</p>
      </div>
    </footer>
  )
}

function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      className={`back-to-top ${visible ? 'visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
    >
      ↑
    </button>
  )
}

/* ────────── APP ────────── */
export default function App() {
  useScrollAnimation()

  const scrollToContact = () =>
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div style={{ width: '100%' }}>
      <Navbar onQuoteClick={scrollToContact} />
      <Hero onQuoteClick={scrollToContact} />
      <TrustSection />
      <ServicesSection />
      <FeatureBlocks />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <Footer />
      <BackToTop />
    </div>
  )
}
