import { useState } from 'react'
import { Link } from 'react-router-dom'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import crmShot from '../assets/showcase-crm.jpg'
import hrmsShot from '../assets/showcase-hrms.jpg'
import imsShot from '../assets/showcase-ims.jpg'
import step1 from '../assets/step-1.png'
import step2 from '../assets/step-2.png'
import step3 from '../assets/step-3.png'
import './Home.scss'

const WHATSAPP_URL = 'https://wa.me/917591907003'

// CEO message: get Mr. Arun Kumar's approval before going live
const QUOTES = [
  {
    side: 'left',
    text: 'We built Trellisco so growing businesses can run their work from one place.',
    author: 'Arun Kumar, CEO, Trellisco',
  },
  {
    side: 'right',
    text: 'Trellisco brings HR, inventory and CRM together, so your team works from one source of truth.',
    author: 'Trellisco Team',
  },
]

const Svg = ({ children, ...props }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    {children}
  </svg>
)

const PeopleIcon = () => (
  <Svg>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3 19c.4-3.2 2.8-5 6-5s5.6 1.8 6 5M15.5 5.2a3 3 0 0 1 0 5.6M17.5 14.4c2 .6 3.2 2.1 3.5 4.6" />
  </Svg>
)

const BoxIcon = () => (
  <Svg>
    <path d="M12 3 4 7v10l8 4 8-4V7l-8-4ZM4 7l8 4 8-4M12 11v10" />
  </Svg>
)

const ChartIcon = () => (
  <Svg>
    <path d="M5 20v-7M12 20V5M19 20v-10" />
  </Svg>
)

function QuoteCard({ side, text, author }) {
  return (
    <figure className={`home-hero__quote home-hero__quote--${side}`}>
      <div className="home-hero__quote-card">
        <span className="home-hero__quote-mark" aria-hidden="true">”</span>
        <blockquote>“{text}”</blockquote>
        <figcaption>- {author}</figcaption>
      </div>
    </figure>
  )
}

function HeroSection() {
  return (
    <section className="home-hero">
      {QUOTES.map((q) => (
        <QuoteCard key={q.side} {...q} />
      ))}

      <div className="home-hero__content">
        <Link to="/t-erp-login?fresh=1" className="home-hero__pill">
          <span className="home-hero__dot" />
          Try TrelliscoERP for free!
          <span className="home-hero__pill-arrow">
            <Svg><path d="M5 12h14M13 6l6 6-6 6" /></Svg>
          </span>
        </Link>

        <h1 className="home-hero__title">
          <span className="home-hero__line">
            All-in-one ERP Platform
            <span className="home-hero__tiles" aria-hidden="true">
              <span className="home-hero__tile home-hero__tile--blue"><PeopleIcon /></span>
              <span className="home-hero__tile home-hero__tile--violet"><BoxIcon /></span>
            </span>
          </span>
          <span className="home-hero__line">
            Powering Your Business
            <span className="home-hero__tile home-hero__tile--red" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 2 4 14h6l-1 8 11-13h-7l1-7Z" /></svg>
            </span>
            Growth
          </span>
        </h1>

        <p className="home-hero__subtitle">
          We help growing businesses run HR, inventory, CRM and more from one place.
          One platform for your team, one source of truth for you.
        </p>

        <Link to="/t-erp-login?fresh=1" className="home-hero__cta">
          <span className="home-hero__cta-icon">
            <Svg><path d="M5 12h14M13 6l6 6-6 6" /></Svg>
          </span>
          Free Trial
        </Link>

        <div className="home-hero__proof">
          <div className="home-hero__stack" aria-hidden="true">
            <span className="home-hero__avatar home-hero__avatar--blue"><PeopleIcon /></span>
            <span className="home-hero__avatar home-hero__avatar--violet"><BoxIcon /></span>
            <span className="home-hero__avatar home-hero__avatar--orange"><ChartIcon /></span>
            <span className="home-hero__avatar home-hero__avatar--more">10+</span>
          </div>
          <div className="home-hero__proof-text">
            <strong>10+ industries</strong>
            <span>One connected platform</span>
          </div>
        </div>
      </div>
    </section>
  )
}

// Put the IMS page link in `href`; while empty, the card opens WhatsApp
const PRODUCTS = [
  { key: 'hrms', name: 'Trellisco HRMS', url: 'trelliscoerp.com/HRMS', image: hrmsShot, href: 'https://trelliscoerp.com/HRMS/' },
  { key: 'crm', name: 'Trellisco CRM', url: 'trelliscoerp.com/CRM', image: crmShot, href: 'https://trelliscoerp.com/CRM/' },
  { key: 'ims', name: 'Trellisco IMS', url: 'Trellisco IMS', image: imsShot, href: '' },
]

// The set is repeated so one half of the track is wider than a large screen
const LOOP = [...PRODUCTS, ...PRODUCTS]

function ProductCard({ product, hidden }) {
  const { key, name, url, image, href } = product

  return (
    <a
      className={`product-card product-card--${key}`}
      href={href || WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={href ? `See more about ${name}` : `Ask about ${name} on WhatsApp`}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
    >
      <span className="product-card__shape product-card__shape--a" />
      <span className="product-card__shape product-card__shape--b" />
      <span className="product-card__shape product-card__shape--c" />

      <div className="product-card__window">
        <div className="product-card__bar">
          <i />
          <i />
          <i />
          <span>{url}</span>
        </div>
        <div className="product-card__screen">
          <img src={image} alt={`${name} page`} />
        </div>
      </div>

      <span className="product-card__more">✦ {href ? 'See more' : 'Ask for a demo'}</span>
    </a>
  )
}

function ProductSlider() {
  return (
    <section className="product-slider" aria-label="Trellisco products">
      <div className="product-slider__track">
        {[0, 1].map((half) => (
          <div className="product-slider__group" key={half}>
            {LOOP.map((product, i) => (
              <ProductCard
                key={`${product.key}-${i}`}
                product={product}
                hidden={half === 1 || i >= PRODUCTS.length}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

// ---- why choose section ----
const Art = ({ children }) => (
  <svg className="why__icon" viewBox="0 0 72 72" fill="none" stroke="#1f2a44" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
)

const BLUE = '#1464ff'
const NAVY = '#1f2a44'

const REASONS = [
  {
    title: 'All-in-One Platform',
    text: 'HR, CRM, inventory and more, so your team stops juggling separate apps.',
    art: (
      <Art>
        <circle cx="34" cy="38" r="22" fill={BLUE} stroke="none" />
        <path d="M12 38h44M34 16c-14 12-14 32 0 44M34 16c14 12 14 32 0 44" />
        <path d="M49 8h16v11H49zM49 8v22" fill="#fff" />
        <circle cx="57" cy="55" r="10" fill="#fff" />
        <path d="M52 55l4 4 6-7" />
      </Art>
    ),
  },
  {
    title: 'Easy to Get Started',
    text: 'Onboarding support helps your team get up and running with confidence.',
    art: (
      <Art>
        <path d="M36 6c9 8 11 19 8 32H28c-3-13-1-24 8-32Z" fill={BLUE} />
        <circle cx="36" cy="22" r="4.5" fill="#fff" />
        <path d="M28 30l-9 11 10-2M44 30l9 11-10-2" fill={NAVY} />
        <path d="M31 45v10M36 45v18M41 45v10" />
      </Art>
    ),
  },
  {
    title: 'Grow As You Go',
    text: 'Start with the modules you need today and add more as your business grows.',
    art: (
      <Art>
        <path d="M10 62V46h13v16M30 62V34h13v28" fill="#fff" />
        <path d="M50 62V22h13v40" fill={BLUE} />
        <path d="M6 62h62M10 32l18-14 8 6 18-16M44 8h10v10" />
      </Art>
    ),
  },
  {
    title: 'Access by Role',
    text: 'Role-based permissions let each person see only what they need.',
    art: (
      <Art>
        <path d="M36 7l24 9v18c0 16-10 26-24 31C22 60 12 50 12 34V16l24-9Z" fill="#fff" />
        <path d="M36 7l24 9v18c0 16-10 26-24 31Z" fill={BLUE} />
        <rect x="26" y="33" width="20" height="16" rx="3" fill={NAVY} />
        <path d="M30 33v-5a6 6 0 0 1 12 0v5" />
      </Art>
    ),
  },
  {
    title: 'Works Where You Do',
    text: 'Use it on your desktop at the office or on your phone on the move.',
    art: (
      <Art>
        <rect x="6" y="14" width="48" height="34" rx="4" fill="#fff" />
        <path d="M11 19h38v24H11z" fill={BLUE} stroke="none" />
        <path d="M22 60h16M30 48v12" />
        <rect x="46" y="30" width="20" height="34" rx="4" fill={NAVY} />
        <path d="M53 58h6" stroke="#fff" />
      </Art>
    ),
  },
  {
    title: 'A Team You Can Reach',
    text: 'Talk to our team by chat, email or phone whenever you need help.',
    art: (
      <Art>
        <path d="M8 12h38v28H24l-10 9v-9H8Z" fill="#fff" />
        <path d="M28 28h36v26h-6v9l-10-9H28Z" fill={BLUE} />
        <path d="M17 21h20M17 29h6" />
        <path d="M38 41h.1M46 41h.1M54 41h.1" stroke="#fff" strokeWidth="4" />
      </Art>
    ),
  },
]

function WhyChoose() {
  return (
    <section className="why">
      <div className="why__frame">
        <header className="why__head">
          <h2>Why Choose Trellisco ERP?</h2>
          <p>See what you get when your business runs on one platform built around your team:</p>
        </header>

        <div className="why__grid">
          {REASONS.map(({ title, text, art }) => (
            <article className="why__item" key={title}>
              {art}
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>

        <div className="why__foot">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="why__btn">
            Book a Demo
          </a>
        </div>
      </div>
    </section>
  )
}

// ---- how to get started section (same three steps as TERPLogin) ----
const STEPS = [
  {
    title: 'Sign in with Google',
    text: 'Continue with your Google account. There is no new password to create to get started.',
    image: step1,
  },
  {
    title: 'Choose your products',
    text: 'Pick the products your business needs, such as HRMS, CRM or IMS, and a package for each.',
    image: step2,
  },
  {
    title: 'Create your company license',
    text: 'Add your company details and create the license. Your admin login is then ready to use.',
    image: step3,
  },
]

function GetStarted() {
  const [active, setActive] = useState(0)

  return (
    <section className="steps">
      <div className="steps__frame">
        <header className="steps__head">
          <h2>How to Get Started with Trellisco ERP</h2>
          <p>Set up your workspace yourself in three simple steps.</p>
        </header>

        <ol className="steps__rail">
          {STEPS.map(({ title }, i) => (
            <li key={title} className={i < active ? 'is-done' : undefined}>
              <button
                type="button"
                className={`steps__tab${active === i ? ' is-active' : ''}`}
                aria-current={active === i ? 'step' : undefined}
                onClick={() => setActive(i)}
              >
                <span className="steps__node" aria-hidden="true">{i + 1}</span>
                <span className="steps__title">{title}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="steps__stage">
          <div className="steps__copy" aria-live="polite">
            <div className="steps__slides">
              {STEPS.map(({ title, text }, i) => (
                <div key={title} className={`steps__slide${active === i ? ' is-active' : ''}`}>
                  <span className="steps__count">Step {i + 1} of {STEPS.length}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
            <Link to="/t-erp-login?fresh=1" className="steps__cta">
              Set up your workspace
            </Link>
          </div>

          <Link to="/t-erp-login?fresh=1" className="steps__visual" aria-label="Set up your workspace">
            {STEPS.map(({ title, image }, i) => (
              <img
                key={title}
                src={image}
                alt={active === i ? title : ''}
                width="486"
                height="548"
                className={active === i ? 'is-active' : undefined}
              />
            ))}
          </Link>
        </div>
      </div>
    </section>
  )
}

// ---- frequently asked questions ----
const FAQS = [
  {
    q: 'What is Trellisco ERP?',
    a: 'Trellisco is an all-in-one ERP platform that helps you run HR, inventory, CRM and more from one place.',
  },
  {
    q: 'How do I get started?',
    a: 'Sign in with Google, choose your products and create your company license. Your admin login is then ready to use.',
  },
  {
    q: 'Can I choose only the products I need?',
    a: 'Yes. Pick the products your business needs, and add more as your business grows.',
  },
  {
    q: 'Who can see my company data inside the platform?',
    a: 'Role-based permissions let each person see only what they need.',
  },
  {
    q: 'Can I use it on my phone?',
    a: 'Yes. Use it on your desktop at the office or on your phone on the move.',
  },
  {
    q: 'What is the pricing?',
    a: 'It depends on the products and packages you choose. Chat with our team for details.',
  },
]

function Faq() {
  const [open, setOpen] = useState([])

  // opened answers stay open until that same question is clicked again
  const toggle = (i) =>
    setOpen((prev) => (prev.includes(i) ? prev.filter((n) => n !== i) : [...prev, i]))

  return (
    <section className="faq">
      <header className="faq__head">
        <h2>Frequently Asked Questions</h2>
        <p>Got questions? Here are the ones we hear most.</p>
      </header>

      <div className="faq__list">
        {FAQS.map(({ q, a }, i) => {
          const isOpen = open.includes(i)

          return (
            <div className={`faq__item${isOpen ? ' is-open' : ''}`} key={q}>
              <button
                type="button"
                className="faq__question"
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${i}`}
                onClick={() => toggle(i)}
              >
                <span className="faq__toggle" aria-hidden="true" />
                <span className="faq__bubble">{q}</span>
              </button>

              <div className="faq__answer" id={`faq-answer-${i}`}>
                <div className="faq__answer-inner">
                  <div className="faq__reply">
                    <span className="faq__avatar" aria-hidden="true">T</span>
                    <p>{a}</p>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function Home() {
  return (
    <>
      <Nav />
      <main>
        <HeroSection />
        <ProductSlider />
        <WhyChoose />
        <GetStarted />
        <Faq />
      </main>
      <Footer />
    </>
  )
}

export default Home