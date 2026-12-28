

/*
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const SERVICES_PREVIEW = [
  {
    icon: '',
    title: 'FTL Dry Cargo',
    text: 'Full-truck-load movement for FMCG, pharma, and general dry goods.',
    image: '/images/ftl-dry-cargo.png'
  },
  {
    icon: '',
    title: 'Reefer / Cold Chain',
    text: 'Temperature-controlled transport for fruits, meat, chicken and frozen food.',
    image: '/images/reefer-cold-chain.png'
  },
  {
    icon: '',
    title: 'Cold Storage Support',
    text: 'Connect with our cold-storage partner network for short- or long-term needs.',
    image: '/images/cold-storage.png'
  }
];

const INDUSTRIES_PREVIEW = [
  'Fruits & Vegetables',
  'Meat & Poultry',
  'Frozen Food',
  'Pharma',
  'FMCG',
  'Dry Goods'
];

const STATS = [
  {
    value: '31',
    label: 'Trucks in Fleet',
    detail: 'Fleet Capacity',
    icon: '🚛'
  },
  {
    value: '02',
    label: 'Cargo Types',
    detail: 'Dry & Reefer',
    icon: '📦'
  },
  {
    value: 'Pan-India',
    label: 'Operating Coverage',
    detail: 'Across India',
    icon: '🇮🇳'
  }
];

export default function Home() {
  const { t } = useLanguage();
  const [flippedCard, setFlippedCard] = useState(null);

  const toggleCard = (index) => {
    setFlippedCard((current) => current === index ? null : index);
  };

  return (
    <main className="home-page">

      {}
      <section className="hero-banner home-hero">
        <div className="container hero-inner">
          <div className="hero-content">
            <span className="hero-eyebrow">
              RELIABLE ROAD FREIGHT & COLD CHAIN LOGISTICS
            </span>

            <h1>{t('home_title')}</h1>

            <p>{t('home_subtitle')}</p>

            <div className="hero-actions">
              <Link to="/partner" className="btn btn-accent">
                Partner With Us
              </Link>

              <Link to="/enquire/transport" className="btn btn-outline hero-quote-btn">
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="container home-sections">

        {}
        <section className="page-section home-stats-section">
          <div className="stats-strip home-stats-grid">
            {STATS.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
                <div className="stat-detail">{stat.detail}</div>
              </div>
            ))}
          </div>
        </section>

        {}
        <section className="page-section">
          <div className="section-heading">
            <span className="section-eyebrow">OUR CAPABILITIES</span>
            <h2>What We Move</h2>
            <p>
              From full-truck-load dry cargo to temperature-controlled cold chain.
            </p>
          </div>

          <div className="cards-grid service-flip-grid">
            {SERVICES_PREVIEW.map((service, index) => (
              <button
                type="button"
                className={`service-flip-card ${
                  flippedCard === index ? 'is-flipped' : ''
                }`}
                key={service.title}
                onClick={() => toggleCard(index)}
                aria-label={`${service.title}. ${
                  flippedCard === index ? 'Show photo' : 'Show service details'
                }`}
                aria-pressed={flippedCard === index}
              >
                <span className="service-flip-inner">

                  {}
                  <span className="service-flip-face service-flip-front">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                    />

                    <span className="service-flip-overlay">
                      <span className="service-flip-title">
                        {service.title}
                      </span>

                      <span className="service-flip-hint">
                        Hover or tap to discover
                      </span>
                    </span>
                  </span>

                  {}
                  <span className="service-flip-face service-flip-back">
                    <span className="service-flip-icon">
                      {service.icon}
                    </span>

                    <span className="service-flip-back-title">
                      {service.title}
                    </span>

                    <span className="service-flip-description">
                      {service.text}
                    </span>

                    <span className="service-flip-hint">
                      Tap to see photo
                    </span>
                  </span>

                </span>
              </button>
            ))}
          </div>

          <div className="home-section-action">
            <Link to="/services" className="btn btn-outline btn-sm">
              View All Services
            </Link>
          </div>
        </section>

        {}
        <section className="page-section industries-section">
          <div className="section-heading">
            <span className="section-eyebrow">INDUSTRIES WE SUPPORT</span>
            <h2>Industries We Serve</h2>
            <p>
              Logistics solutions for a range of products and business sectors.
            </p>
          </div>

          <div className="cards-grid">
            {INDUSTRIES_PREVIEW.map((industry) => (
              <div className="info-card industry-card" key={industry}>
                <h3>{industry}</h3>
              </div>
            ))}
          </div>
        </section>

        {}
        <section className="page-section">
          <div className="cta-banner home-cta-banner">
            <span className="section-eyebrow">LET'S WORK TOGETHER</span>

            <h2>Ready to work with us?</h2>

            <p>
              Register as a client, transporter, or vendor — or send us
              a quick enquiry first.
            </p>

            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary">
                Start Registration
              </Link>

              <Link to="/resume" className="btn btn-outline">
                {t('home_resume')}
              </Link>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
*/

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const SERVICES_PREVIEW = [
  {
    icon: '',
    title: 'FTL Dry Cargo',
    text: 'We provide dedicated FTL transportation for businesses moving bulk and general dry goods across  India. Our  services cover  FMCG, pharmaceuticals, packaged  products, and other commercial  cargo, with flexible, Safe, Reliable and Efficient  vehicle arrangements  for regular and  one-time  shipments.',
    image: '/images/ftl-dry-cargo.png'
  },
  {
    icon: '',
    title: 'Reefer / Cold Chain',
    text: 'We provide temperature-controlled transportation for perishable and sensitive goods, including fruits, vegetables, meat, poultry, chicken, and frozen food. Our reefer capabilities support temperature requirements from -22°C to ambient, helping maintain cargo quality throughout transit.',
    image: '/images/reefer-cold-chain.png'
  },
  {
    icon: '',
    title: 'Cold Storage Support',
    text: 'We connect businesses with our cold-storage partner network for short-term and long-term storage requirements. Our coordination support covers products such as fruits, vegetables, meat, frozen food, and pharmaceuticals, helping simplify cold-chain logistics. Reliable storage seamless logistics',
    image: '/images/cold-storage.png'
  }
];

const INDUSTRIES_PREVIEW = [
  'Fruits & Vegetables',
  'Meat & Poultry',
  'Frozen Food',
  'Pharma',
  'FMCG',
  'Dry Goods'
];

const STATS = [
  {
    value: '',
    label: 'A dedicated fleet of trucks supporting reliable transportation of dry and temperature-sensitive cargo across India.',
    detail: 'Fleet Capacity',
    icon: ''
  },
  {
    value: '',
    label: 'Specialized logistics solutions for two major cargo categories: dry goods and temperature-controlled products.',
    detail: 'Dry & Reefer',
    icon: ''
  },
  {
    value: '',
    label: 'Pan-India transportation services connecting businesses, suppliers, and destinations across multiple regions.',
    detail: 'Across India',
    icon: ''
  }
];

export default function Home() {
  const { t } = useLanguage();
  const [flippedCard, setFlippedCard] = useState(null);

  const toggleCard = (index) => {
    setFlippedCard((current) => current === index ? null : index);
  };

  const handleCardKeyDown = (event, index) => {
    // Let the quote link handle its own keyboard interaction.
    if (event.target.closest('a')) return;

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleCard(index);
    }
  };

  return (
    <main className="home-page">

      {/* HERO SECTION */}
      <section className="hero-banner home-hero">
        <div className="container hero-inner">
          <div className="hero-content">
            <span className="hero-eyebrow">
              RELIABLE ROAD FREIGHT & COLD CHAIN LOGISTICS
            </span>

            <h1>{t('home_title')}</h1>

            <p>{t('home_subtitle')}</p>

            <div className="hero-actions">
              <Link to="/partner" className="btn btn-accent">
                Partner With Us
              </Link>

              <Link
                to="/enquire/transport"
                className="btn btn-outline hero-quote-btn"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="container home-sections">

        {/* COMPANY STATISTICS */}
        <section className="page-section home-stats-section">
          <div className="stats-strip home-stats-grid">
            {STATS.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
                <div className="stat-detail">{stat.detail}</div>
              </div>
            ))}
          </div>
        </section>

        {/* SERVICES */}
        <section className="page-section">
          <div className="section-heading">
            <span className="section-eyebrow">OUR CAPABILITIES</span>
            <h2>What We Move</h2>
            <p>
              From full-truck-load dry cargo to temperature-controlled cold chain.
            </p>
          </div>

          <div className="cards-grid service-flip-grid">
            {SERVICES_PREVIEW.map((service, index) => (
              <div
                className={`service-flip-card ${
                  flippedCard === index ? 'is-flipped' : ''
                }`}
                key={service.title}
                role="button"
                tabIndex={0}
                onClick={() => toggleCard(index)}
                onKeyDown={(event) => handleCardKeyDown(event, index)}
                aria-label={`${service.title}. ${
                  flippedCard === index
                    ? 'Show photo'
                    : 'Show service details'
                }`}
              >
                <span className="service-flip-inner">

                  {/* FRONT: PHOTO */}
                  <span className="service-flip-face service-flip-front">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                    />

                    <span className="service-flip-overlay">
                      <span className="service-flip-title">
                        {service.title}
                      </span>

                      <span className="service-flip-hint">
                        Hover or tap to discover
                      </span>
                    </span>
                  </span>

                  {/* BACK: SERVICE DETAILS */}
                  <span className="service-flip-face service-flip-back">
                    <span className="service-flip-icon">
                      {service.icon}
                    </span>

                    <span className="service-flip-back-title">
                      {service.title}
                    </span>

                    <span className="service-flip-description">
                      {service.text}
                    </span>

                    <Link
                      to="/enquire/transport"
                      className="btn btn-primary service-flip-quote"
                      onClick={(event) => event.stopPropagation()}
                    >
                      Request a Quote
                    </Link>
                  </span>

                </span>
              </div>
            ))}
          </div>

          <div className="home-section-action">
            <Link to="/services" className="btn btn-outline btn-sm">
              View All Services
            </Link>
          </div>
        </section>

        {/* INDUSTRIES */}
        <section className="page-section industries-section">
          <div className="section-heading">
            <span className="section-eyebrow">INDUSTRIES WE SUPPORT</span>
            <h2>Industries We Serve</h2>
            <p>
              Logistics solutions for a range of products and business sectors.
            </p>
          </div>

          <div className="cards-grid">
            {INDUSTRIES_PREVIEW.map((industry) => (
              <div className="info-card industry-card" key={industry}>
                <h3>{industry}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="page-section">
          <div className="cta-banner home-cta-banner">
            <span className="section-eyebrow">LET'S WORK TOGETHER</span>

            <h2>Ready to work with us?</h2>

            <p>
              Register as a client, transporter, or vendor — or send us
              a quick enquiry first.
            </p>

            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary">
                Start Registration
              </Link>

              <Link to="/resume" className="btn btn-outline">
                {t('home_resume')}
              </Link>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
