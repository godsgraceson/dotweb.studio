import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Camera, Check, Plus, Menu, X } from 'lucide-react'
import { advantages, instagram, messages, navigation, process, services } from './content'
import { Portfolio } from './components/Portfolio'
import { FeaturedConcept } from './components/FeaturedConcept'
import { OrderPreview } from './components/OrderPreview'
import { QuoteSection } from './components/QuoteSection'
import { Brand, EnquiryButton, SectionHeading, ServicesLink, WhatsAppIcon, WhatsAppLink } from './components/ui'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef(null)
  const header = useRef(null)

  useEffect(() => {
    if (!menuOpen) return

    function handleKey(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        if (menuButton.current?.getClientRects().length) menuButton.current.focus()
      }
    }

    function handlePointer(event) {
      if (!header.current?.contains(event.target)) setMenuOpen(false)
    }

    window.addEventListener('keydown', handleKey)
    window.addEventListener('pointerdown', handlePointer)
    return () => {
      window.removeEventListener('keydown', handleKey)
      window.removeEventListener('pointerdown', handlePointer)
    }
  }, [menuOpen])

  return (
    <header className="site-header" ref={header}>
      <div className="container header-inner">
        <Brand />
        <button
          type="button"
          className="menu-button"
          ref={menuButton}
          onClick={() => setMenuOpen(open => !open)}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="main-navigation" className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {navigation.map(([name, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{name}</a>
          ))}
          <a className="mobile-enquiry" href="#contact" onClick={() => setMenuOpen(false)}>Get a free quote <ArrowUpRight size={16} /></a>
        </nav>
        <a href="#contact" className="header-enquiry">Get a free quote <ArrowUpRight size={16} /></a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Independent digital solutions studio</p>
          <h1 id="hero-title">Websites, stores<br /> &amp; <em>custom software.</em></h1>
          <p className="hero-description">We help businesses reach customers, sell online and simplify the work behind the scenes.</p>
          <div className="hero-actions flex flex-wrap items-center">
            <a className="button button-primary" href="#contact">Get a free quote <ArrowUpRight size={17} /></a>
            <ServicesLink />
          </div>
        </div>
        <FeaturedConcept />
      </div>
      <div className="hero-tagline"><div className="container tagline-inner">
        {['Plan', 'Design', 'Develop', 'Grow'].map(word => <span key={word}>{word}</span>)}
      </div></div>
    </section>
  )
}

function Services({ chooseService }) {
  const featured = services.slice(0, 3)
  const additional = services.slice(3)
  return (
    <section id="services" className="section services-section" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading label="Our solutions" id="services-title" description="Start with the problem you want to solve. We’ll help shape the right mix of design, engineering and marketing.">
          What can we <em>build?</em>
        </SectionHeading>
        <div className="solution-grid">
          {featured.map(({ title, visual, description, items, icon: Icon }) => (
            <article className="solution-card" key={title}>
              <div className={'solution-picture solution-' + visual} aria-hidden="true">
                {visual === 'software' ? <OrderPreview /> : <img src={import.meta.env.BASE_URL + 'images/' + (visual === 'web' ? 'cafe' : 'ecommerce') + '.webp'} alt="" loading="lazy" width="900" height="507" />}
                <span className="picture-icon"><Icon size={19} /></span>
              </div>
              <div className="solution-body">
                <h3>{title}</h3><p>{description}</p>
                <ul>{items.map(item => <li key={item}><Check size={13} />{item}</li>)}</ul>
                <a href="#contact" onClick={() => chooseService(title)} aria-label={'Request a quote for ' + title}>Request a quote <ArrowUpRight size={16} /></a>
              </div>
            </article>
          ))}
        </div>
        <div className="more-solutions">
          <h3>Marketing &amp;<br /> tailored solutions</h3>
          <div>{additional.map(({ title, description, items, icon: Icon }) => (
            <details key={title}>
              <summary><Icon size={20} />{title}<Plus className="expand-icon" size={18} /></summary>
              <div className="solution-detail"><p>{description}</p><ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
                <a href="#contact" onClick={() => chooseService(title)}>Discuss {title.toLowerCase()} <ArrowUpRight size={15} /></a>
              </div>
            </details>
          ))}</div>
        </div>
        <div className="service-enquiry flex flex-wrap items-center justify-between">
          <p>Have a business problem you’d like to talk through?</p>
          <EnquiryButton message={messages.services} compact>Chat on WhatsApp</EnquiryButton>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section about-section" aria-labelledby="about-title">
      <div className="container about-grid">
        <div>
          <SectionHeading label="Why Dotweb Studio?" id="about-title">
            Built for <em>your business.</em>
          </SectionHeading>
          <p className="about-description">Work directly with the people designing and building your solution. We agree on scope, explain the trade-offs and help your team get comfortable with what we launch.</p>
          <ul className="advantage-grid">
            {advantages.map(([Icon, title]) => (
              <li key={title}><Icon size={20} strokeWidth={1.65} aria-hidden="true" /><span>{title}</span></li>
            ))}
          </ul>
        </div>
        <aside className="project-brief" aria-labelledby="project-brief-title">
          <h3 id="project-brief-title">What you’ll know before we build</h3>
          <dl>
            <div>
              <dt>Scope</dt>
              <dd>The features we’ll build and what your team will receive.</dd>
            </div>
            <div>
              <dt>Cost and timing</dt>
              <dd>A written quote and the milestones we’ll work toward.</dd>
            </div>
            <div>
              <dt>Launch criteria</dt>
              <dd>The customer journeys we’ll test together before going live.</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section id="process" className="section process-section" aria-labelledby="process-title">
      <div className="container">
        <SectionHeading label="Our process" id="process-title">
          From idea <em>to launch.</em>
        </SectionHeading>
        <ol className="process-grid">
          {process.map(([Icon, title, description], index) => (
            <li key={title}>
              <div className="step-top">
                <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
                <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Brand />
          <p>Ideas Into Impact.</p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          {navigation.map(([name, id]) => <a key={id} href={`#${id}`}>{name}</a>)}
        </nav>
        <div className="footer-social">
          <a href={instagram} target="_blank" rel="noopener noreferrer" aria-label="@dotweb.studio on Instagram">
            <Camera size={17} aria-hidden="true" /> @dotweb.studio <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <WhatsAppLink>
            <WhatsAppIcon size={17} /> WhatsApp enquiry <ArrowUpRight size={15} aria-hidden="true" />
          </WhatsAppLink>
        </div>
      </div>
      <div className="container copyright">© 2026 dotweb studio. All rights reserved.</div>
    </footer>
  )
}

export default function App() {
  const [service, chooseService] = useState('Help me choose')
  return (
    <div id="home">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Services chooseService={chooseService} />
        <About />
        <Process />
        <Portfolio />
        <QuoteSection service={service} onServiceChange={chooseService} />
      </main>
      <Footer />
      <WhatsAppLink className="floating-enquiry" label="Enquire on WhatsApp">
        <WhatsAppIcon size={27} />
      </WhatsAppLink>
    </div>
  )
}
