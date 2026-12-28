/*
import { Link } from 'react-router-dom';

const SERVICES = [
  { icon: '🚛', title: 'Full Truck Load (FTL) — Dry Cargo', text: 'Dedicated full-truck movement for FMCG, pharma, and general dry goods, across open, closed, and container vehicles.' },
  { icon: '❄️', title: 'Reefer / Temperature-Controlled Transport', text: 'Cold-chain road freight for fruits, meat, chicken, and frozen food, with temperature ranges from -22°C to ambient.' },
  { icon: '🏭', title: 'Cold Storage Coordination', text: 'Connecting clients with our cold-storage partner network for short- or long-term storage needs.' },
  { icon: '📦', title: 'Pharma & FMCG Logistics', text: 'Compliance-aware transport for pharmaceutical and fast-moving consumer goods shipments.' },
  { icon: '🗺️', title: 'Pan-India Coverage', text: 'Lane coverage across Indian states, with a 31-truck fleet supporting regular and one-off routes.' },
  { icon: '📑', title: 'Documentation Support', text: 'E-way bill coordination and POD (proof of delivery) handling as part of every shipment.' }
];

export default function Services() {
  return (
    <div>
      <section className="hero-banner sm">
        <div className="container">
          <h1>Our Services</h1>
          <p>Road-freight logistics for temperature-controlled and dry cargo, across India.</p>
        </div>
      </section>

      <div className="container">
        <section className="page-section">
          <div className="cards-grid">
            {SERVICES.map((s) => (
              <div className="info-card" key={s.title}>
                <div className="icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="page-section">
          <div className="cta-banner">
            <h2>Need a quote for a specific shipment?</h2>
            <div className="hero-actions" style={{ marginTop: 16 }}>
              <Link to="/enquire/transport" className="btn btn-primary">Request a Transport Quote</Link>
              <Link to="/enquire/storage" className="btn btn-outline">Cold Storage Enquiry</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
*/






import { useState } from 'react';
import { Link } from 'react-router-dom';

const SERVICES = [
  {
    title: 'Full Truck Load (FTL) — Dry Cargo',
    text: 'Dedicated full-truck-load transportation for FMCG, pharma and general dry goods.',
    details: 'Transportation solutions for businesses moving bulk and general dry cargo across India.',
    link: '/enquire/transport',
    button: 'Request a Transport Quote'
  },
  {
    title: 'Reefer / Temperature-Controlled Transport',
    text: 'Temperature-controlled road freight for fruits, meat, poultry and frozen food.',
    details: 'Our 32ft refrigerated trucks support temperature requirements ranging from -22°C to ambient.',
    link: '/enquire/transport',
    button: 'Request a Transport Quote'
  },
  {
    title: 'Cold Storage Coordination',
    text: 'Connect with our cold-storage partner network for short- or long-term storage needs.',
    details: 'We coordinate with cold-storage partners to help businesses manage their storage requirements.',
    link: '/enquire/storage',
    button: 'Cold Storage Enquiry'
  },
  {
    title: 'Pharma & FMCG Logistics',
    text: 'Transportation support for pharmaceutical products and fast-moving consumer goods.',
    details: 'Logistics coordination for sensitive pharmaceutical cargo and general FMCG shipments.',
    link: '/enquire/transport',
    button: 'Request a Transport Quote'
  },
  {
    title: 'Pan-India Coverage',
    text: 'Transportation coordination for business shipments across destinations in India.',
    details: 'Discuss your pickup location, delivery destination and shipment requirements with our team.',
    link: '/enquire/transport',
    button: 'Plan Your Shipment'
  },
  {
    title: 'Documentation Support',
    text: 'E-way bill coordination and proof-of-delivery handling for shipments.',
    details: 'Our documentation support helps coordinate shipment-related paperwork and delivery records.',
    link: '/enquire/transport',
    button: 'Discuss Your Requirement'
  }
];

export default function Services() {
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
    <main className="services-page">

      {/* HERO SECTION */}

      <section className="hero-banner sm services-hero">
        <div className="container">
          <span className="section-eyebrow">
            OUR LOGISTICS SOLUTIONS
          </span>

          <h1>Our Services</h1>

          <p>
            Road-freight and cold-chain logistics solutions
            for temperature-sensitive and general cargo across India.
          </p>
        </div>
      </section>

      <div className="container">

        {/* SERVICES SECTION */}

        <section className="page-section services-section">

          <div className="section-heading">
            <span className="section-eyebrow">
              WHAT WE OFFER
            </span>

            <h2>Transportation &amp; Logistics Services</h2>

            <p>
              Explore our logistics services and connect with
              our team to discuss your business requirements.
            </p>
          </div>

          {/* SIX SERVICE FLIP CARDS */}

          <div className="services-flip-grid">

            {SERVICES.map((service, index) => (
              <div
                className={`services-flip-card ${
                  flippedCard === index ? 'is-flipped' : ''
                }`}
                key={service.title}
                role="button"
                tabIndex={0}
                onClick={() => toggleCard(index)}
                onKeyDown={(event) => handleCardKeyDown(event, index)}
                aria-label={`${service.title}. ${
                  flippedCard === index
                    ? 'Show service information'
                    : 'Show enquiry option'
                }`}
                aria-pressed={flippedCard === index}
              >

                <div className="services-flip-inner">

                  {/* FRONT SIDE */}

                  <div className="services-flip-face services-flip-front">

                    <span className="services-card-number">
                      0{index + 1}
                    </span>

                    <div className="services-front-content">
                      <h3>{service.title}</h3>

                      <p>{service.text}</p>

                      <span className="services-flip-hint">
                        Hover or tap to explore
                      </span>
                    </div>

                  </div>

                  {/* BACK SIDE */}

                  <div className="services-flip-face services-flip-back">

                    <div className="services-back-content">

                      <span className="services-back-eyebrow">
                        GLACIOUS FRESH SERVICES
                      </span>

                      <h3>{service.title}</h3>

                      <p>{service.details}</p>

                      <Link
                        to={service.link}
                        className="btn btn-primary services-quote-btn"
                        onClick={(event) => event.stopPropagation()}
                      >
                        {service.button}
                      </Link>

                      <span className="services-flip-hint">
                        Tap to return
                      </span>

                    </div>

                  </div>

                </div>
              </div>
            ))}

          </div>
        </section>

        {/* CALL TO ACTION */}

        <section className="page-section">

          <div className="cta-banner services-cta">

            <span className="section-eyebrow">
              LET'S WORK TOGETHER
            </span>

            <h2>Need a Quote for Your Shipment?</h2>

            <p>
              Tell us about your transportation or cold-storage
              requirements. Our team will help you with the next step.
            </p>

            <div className="hero-actions services-cta-actions">

              <Link
                to="/enquire/transport"
                className="btn btn-primary"
              >
                Request a Transport Quote
              </Link>

              <Link
                to="/enquire/storage"
                className="btn btn-outline"
              >
                Cold Storage Enquiry
              </Link>

            </div>

          </div>

        </section>

      </div>
    </main>
  );
}
