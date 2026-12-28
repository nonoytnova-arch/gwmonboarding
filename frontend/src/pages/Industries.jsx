/*
const INDUSTRIES = [
  { icon: '🍎', title: 'Fruits & Vegetables', text: 'Temperature-controlled transport to preserve freshness across long-haul routes.' },
  { icon: '🍗', title: 'Meat & Poultry', text: 'Reefer transport built for strict temperature and hygiene requirements.' },
  { icon: '🧊', title: 'Frozen Food', text: 'Sub-zero cold chain for frozen goods, down to -22°C.' },
  { icon: '💊', title: 'Pharma', text: 'Compliance-aware handling for pharmaceutical shipments.' },
  { icon: '🛒', title: 'FMCG', text: 'Reliable dry and ambient transport for fast-moving consumer goods.' },
  { icon: '📦', title: 'Dry Goods', text: 'General full-truck-load freight for non-perishable cargo.' }
];

export default function Industries() {
  return (
    <div>
      <section className="hero-banner sm">
        <div className="container">
          <h1>Industries We Serve</h1>
          <p>Specialised transport for the cargo types that matter most to our clients.</p>
        </div>
      </section>

      <div className="container">
        <section className="page-section">
          <div className="cards-grid">
            {INDUSTRIES.map((i) => (
              <div className="info-card" key={i.title}>
                <div className="icon">{i.icon}</div>
                <h3>{i.title}</h3>
                <p>{i.text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
*/

import { useState } from 'react';
import { Link } from 'react-router-dom';

const INDUSTRIES = [
  {
    title: 'Fruits & Vegetables',
    text: 'Temperature-controlled transport to preserve freshness across long-haul routes.'
  },
  {
    title: 'Meat & Poultry',
    text: 'Reefer transport designed for temperature-sensitive meat and poultry shipments.'
  },
  {
    title: 'Frozen Food',
    text: 'Temperature-controlled transportation for frozen products, supporting requirements down to -22°C.'
  },
  {
    title: 'Pharma',
    text: 'Temperature-conscious transportation for pharmaceutical and sensitive products.'
  },
  {
    title: 'FMCG',
    text: 'Reliable transportation solutions for fast-moving consumer goods.'
  },
  {
    title: 'Dry Goods',
    text: 'Full-truck-load transportation for general and non-perishable cargo.'
  }
];

export default function Industries() {
  const [flippedCard, setFlippedCard] = useState(null);

  const toggleCard = (index) => {
    setFlippedCard((current) => current === index ? null : index);
  };

  const handleCardKeyDown = (event, index) => {
    if (event.target.closest('a')) return;

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleCard(index);
    }
  };

  return (
    <main className="industries-page">

      {/* HERO SECTION */}

      <section className="hero-banner sm industries-hero">
        <div className="container">
          <span className="section-eyebrow">
            OUR INDUSTRY EXPERTISE
          </span>

          <h1>Industries We Serve</h1>

          <p>
            Specialised transportation solutions for different
            cargo types and industry requirements across India.
          </p>
        </div>
      </section>

      <div className="container">

        <section className="page-section industries-section">

          <div className="section-heading">
            <span className="section-eyebrow">
              OUR CARGO EXPERTISE
            </span>

            <h2>Industries We Serve</h2>

            <p>
              From temperature-sensitive products to general
              freight, explore our transportation capabilities.
            </p>
          </div>

          {/* SIX INDUSTRY FLIP CARDS */}

          <div className="industries-flip-grid">

            {INDUSTRIES.map((industry, index) => (
              <div
                className={`industries-flip-card ${
                  flippedCard === index ? 'is-flipped' : ''
                }`}
                key={industry.title}
                role="button"
                tabIndex={0}
                onClick={() => toggleCard(index)}
                onKeyDown={(event) => handleCardKeyDown(event, index)}
                aria-label={`${industry.title}. ${
                  flippedCard === index
                    ? 'Show industry information'
                    : 'Show enquiry option'
                }`}
                aria-pressed={flippedCard === index}
              >

                <div className="industries-flip-inner">

                  {/* FRONT SIDE */}

                  <div className="industries-flip-face industries-flip-front">

                    <span className="industries-card-number">
                      0{index + 1}
                    </span>

                    <div className="industries-front-content">
                      <h3>{industry.title}</h3>

                      <p>{industry.text}</p>

                      <span className="industries-flip-hint">
                        Hover or tap to explore
                      </span>
                    </div>

                  </div>

                  {/* BACK SIDE */}

                  <div className="industries-flip-face industries-flip-back">

                    <div className="industries-back-content">

                      <span className="industries-back-eyebrow">
                        TRANSPORTATION SOLUTIONS
                      </span>

                      <h3>{industry.title}</h3>

                      <p>
                        Looking for reliable transportation
                        for your {industry.title.toLowerCase()} cargo?
                        Connect with our team to discuss your
                        requirements.
                      </p>

                      <Link
                        to="/enquire/transport"
                        className="btn btn-primary industries-quote-btn"
                        onClick={(event) => event.stopPropagation()}
                      >
                        Request a Quote
                      </Link>

                      <span className="industries-flip-hint">
                        Tap to return
                      </span>

                    </div>

                  </div>

                </div>
              </div>
            ))}

          </div>

        </section>

      </div>
    </main>
  );
}
