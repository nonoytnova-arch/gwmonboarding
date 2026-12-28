

/*
import { useState } from 'react';
import { Link } from 'react-router-dom';

const FLEET_PHOTOS = [
  '/images/jpg1.jpg',
  '/images/jpg2.jpg',
  '/images/jpg3.jpg',
  '/images/jpg4.jpg',
  '/images/jpg5.jpg',
  '/images/jpg6.jpg'
];

export default function Fleet() {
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
    <main className="fleet-page">

      <style>{`
        

        .fleet-page .fleet-hero {
          padding: 65px 0;
        }

        .fleet-page .fleet-hero h1 {
          margin: 12px 0;
        }

        .fleet-page .fleet-intro {
          padding-top: 55px;
        }

        

        .fleet-flip-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 28px;
          margin-top: 35px;
        }

        .fleet-flip-card {
          height: 370px;
          perspective: 1200px;
          cursor: pointer;
          outline: none;
        }

        .fleet-flip-inner {
          width: 100%;
          height: 100%;
          position: relative;
          transform-style: preserve-3d;
          transition: transform 0.8s cubic-bezier(0.2, 0.7, 0.2, 1);
          border-radius: 18px;
        }

        .fleet-flip-card:hover .fleet-flip-inner,
        .fleet-flip-card.is-flipped .fleet-flip-inner {
          transform: rotateY(180deg);
        }

        .fleet-flip-card:focus-visible {
          outline: 3px solid #19a83b;
          outline-offset: 5px;
          border-radius: 18px;
        }

        

        .fleet-flip-face {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          border-radius: 18px;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          box-shadow: 0 8px 25px rgba(0,0,0,0.13);
        }

        

        .fleet-flip-front {
          background: #f2f2f2;
        }

        .fleet-flip-front img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        .fleet-flip-card:hover .fleet-flip-front img {
          transform: scale(1.06);
        }

        

        .fleet-flip-overlay {
          position: absolute;
          inset: 0;
          padding: 25px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          color: #fff;
          background: linear-gradient(
            to top,
            rgba(0,0,0,0.82),
            rgba(0,0,0,0.12) 65%,
            transparent
          );
        }

        .fleet-card-category {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
          color: #8bea8e;
          margin-bottom: 9px;
        }

        .fleet-flip-overlay h3 {
          font-size: 23px;
          margin: 0 0 12px;
          color: #fff;
        }

        .fleet-flip-hint {
          font-size: 12px;
          color: rgba(255,255,255,0.85);
        }

        

        .fleet-flip-back {
          transform: rotateY(180deg);
          background: linear-gradient(145deg, #123c2c, #087c43);
          color: #fff;
          padding: 26px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .fleet-back-content {
          width: 100%;
          text-align: left;
        }

        .fleet-back-eyebrow {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
          color: #a5f0a5;
        }

        .fleet-back-content h3 {
          font-size: 23px;
          line-height: 1.3;
          color: #fff;
          margin: 12px 0;
        }

        .fleet-back-content p {
          font-size: 13px;
          line-height: 1.6;
          color: rgba(255,255,255,0.9);
          margin-bottom: 14px;
        }

        .fleet-back-content ul {
          padding-left: 19px;
          margin: 0 0 18px;
        }

        .fleet-back-content li {
          font-size: 12px;
          line-height: 1.8;
          color: #fff;
        }

        .fleet-quote-btn {
          display: inline-flex;
          margin-top: 5px;
        }

        

        .fleet-temperature-card {
          background: #f6f9f6;
          border: 1px solid #e1eae1;
          border-radius: 16px;
          padding: 30px;
        }

        .fleet-temperature-card h3 {
          margin-top: 0;
        }

        .fleet-temperature-card p {
          color: #666;
          line-height: 1.7;
        }

        .temperature-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 20px;
        }

        .temperature-tag {
          padding: 10px 17px;
          border-radius: 30px;
          background: #e2f5e7;
          color: #16733b;
          font-size: 13px;
          font-weight: 700;
        }

        

        .fleet-cta {
          text-align: center;
        }

        .fleet-cta .hero-actions {
          justify-content: center;
        }

        

        @media (max-width: 1024px) {
          .fleet-flip-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 22px;
          }

          .fleet-flip-card {
            height: 360px;
          }
        }

        @media (max-width: 600px) {
          .fleet-flip-grid {
            grid-template-columns: 1fr;
            gap: 22px;
          }

          .fleet-flip-card {
            height: 370px;
          }

          .fleet-flip-back {
            padding: 24px;
          }

          .fleet-back-content h3 {
            font-size: 21px;
          }

          .fleet-temperature-card {
            padding: 22px;
          }

          .fleet-flip-overlay h3 {
            font-size: 21px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .fleet-flip-inner,
          .fleet-flip-front img {
            transition: none;
          }
        }
      `}</style>

      {}

      <section className="hero-banner sm fleet-hero">
        <div className="container">
          <span className="section-eyebrow">
            OUR TRANSPORTATION CAPABILITIES
          </span>

          <h1>Fleet &amp; Capabilities</h1>

          <p>
            Reliable 32ft refrigerated transportation solutions
            for temperature-sensitive cargo across India.
          </p>
        </div>
      </section>

      <div className="container">

        {}

        <section className="page-section fleet-intro">

          <div className="section-heading">
            <span className="section-eyebrow">
              OUR REFRIGERATED FLEET
            </span>

            <h2>32ft Refrigerated Trucks</h2>

            <p>
              Our dedicated refrigerated fleet supports the
              transportation of perishable and temperature-sensitive
              products while helping maintain cargo quality throughout
              transit.
            </p>
          </div>

          {}

          <div className="fleet-flip-grid">

            {FLEET_PHOTOS.map((photo, index) => (
              <div
                className={`fleet-flip-card ${
                  flippedCard === index ? 'is-flipped' : ''
                }`}
                key={photo}
                role="button"
                tabIndex={0}
                onClick={() => toggleCard(index)}
                onKeyDown={(event) => handleCardKeyDown(event, index)}
                aria-label="32ft Refrigerated Truck"
                aria-pressed={flippedCard === index}
              >

                <div className="fleet-flip-inner">

                  {}

                  <div className="fleet-flip-face fleet-flip-front">

                    <img
                      src={photo}
                      alt={`Glacious Fresh 32ft refrigerated truck ${index + 1}`}
                      loading="lazy"
                    />

                    <div className="fleet-flip-overlay">

                      <span className="fleet-card-category">
                        GLACIOUS FRESH FLEET
                      </span>

                      <h3>32ft Refrigerated Truck</h3>

                      <span className="fleet-flip-hint">
                        Hover or tap to discover
                      </span>

                    </div>

                  </div>

                  {}

                  <div className="fleet-flip-face fleet-flip-back">

                    <div className="fleet-back-content">

                      <span className="fleet-back-eyebrow">
                        OUR VEHICLE
                      </span>

                      <h3>32ft Refrigerated Truck</h3>

                      <p>
                        Specialized temperature-controlled
                        transportation for perishable and
                        sensitive cargo.
                      </p>

                      <ul>
                        <li>32ft refrigerated vehicle</li>
                        <li>Temperature-controlled transportation</li>
                        <li>Dry and ambient cargo support</li>
                        <li>Fresh fruits and vegetables</li>
                        <li>Meat, poultry and frozen food</li>
                        <li>Pharmaceutical products</li>
                      </ul>

                      <Link
                        to="/enquire/transport"
                        className="btn btn-primary fleet-quote-btn"
                        onClick={(event) => event.stopPropagation()}
                      >
                        Request a Quote
                      </Link>

                    </div>

                  </div>

                </div>
              </div>
            ))}

          </div>
        </section>

        {}

        <section className="page-section fleet-temperature">

          <div className="section-heading">

            <span className="section-eyebrow">
              COLD CHAIN CAPABILITIES
            </span>

            <h2>Temperature Range Support</h2>

            <p>
              Temperature requirements can be coordinated according
              to cargo specifications and client requirements.
            </p>

          </div>

          <div className="fleet-temperature-card">

            <h3>Flexible Temperature Support</h3>

            <p>
              Our refrigerated transportation capabilities support
              the following requested temperature ranges:
            </p>

            <div className="temperature-tags">

              {[
                'Dry / Ambient',
                '0–5°C',
                '2–8°C',
                '10–15°C',
                '15–20°C',
                '-18°C',
                '-22°C',
                'Custom Range'
              ].map((range) => (
                <span className="temperature-tag" key={range}>
                  {range}
                </span>
              ))}

            </div>
          </div>

        </section>

        {}

        <section className="page-section">

          <div className="cta-banner fleet-cta">

            <span className="section-eyebrow">
              NEED REFRIGERATED TRANSPORT?
            </span>

            <h2>Let's Move Your Cargo Safely</h2>

            <p>
              Connect with Glacious Fresh for reliable
              refrigerated transportation solutions.
            </p>

            <div className="hero-actions">

              <Link
                to="/enquire/transport"
                className="btn btn-primary"
              >
                Get a Transport Quote
              </Link>

              <Link
                to="/partner"
                className="btn btn-outline"
              >
                Partner With Us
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

const FLEET_PHOTOS = [
  '/images/jpg1.jpg',
  '/images/jpg2.png',
  '/images/jpg3.png',
  '/images/jpg4.jpg',
  '/images/jpg5.jpg',
  '/images/jpg6.jpg',
  
];

export default function Fleet() {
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
    <main className="fleet-page">

      {/* HERO SECTION */}

      <section className="hero-banner sm fleet-hero">
        <div className="container">
          <span className="section-eyebrow">
            OUR TRANSPORTATION CAPABILITIES
          </span>

          <h1>Fleet &amp; Capabilities</h1>

          <p>
            Dedicated 32ft refrigerated trucks for temperature-controlled
            transportation of perishable and sensitive cargo across India.
          </p>
        </div>
      </section>

      <div className="container">

        {/* FLEET SECTION */}

        <section className="page-section fleet-intro">

          <div className="section-heading">
            <span className="section-eyebrow">
              OUR REFRIGERATED FLEET
            </span>

            <h2>32ft Refrigerated Trucks</h2>

            <p>
              Our fleet consists of 32ft refrigerated trucks designed
              to transport temperature-sensitive products while helping
              maintain cargo quality throughout transit.
            </p>
          </div>

          {/* SIX FLIP CARDS */}

          <div className="fleet-flip-grid">

            {FLEET_PHOTOS.map((photo, index) => (
              <div
                className={`fleet-flip-card ${
                  flippedCard === index ? 'is-flipped' : ''
                }`}
                key={photo}
                role="button"
                tabIndex={0}
                onClick={() => toggleCard(index)}
                onKeyDown={(event) => handleCardKeyDown(event, index)}
                aria-label={`32ft Refrigerated Truck ${index + 1}. ${
                  flippedCard === index
                    ? 'Show truck photo'
                    : 'Show vehicle details'
                }`}
                aria-pressed={flippedCard === index}
              >

                <div className="fleet-flip-inner">

                  {/* FRONT SIDE */}

                  <div className="fleet-flip-face fleet-flip-front">

                    <img
                      src={photo}
                      alt={`Glacious Fresh 32ft refrigerated truck ${index + 1}`}
                      loading="lazy"
                    />

                    <div className="fleet-flip-overlay">

                      <span className="fleet-card-category">
                        GLACIOUS FRESH FLEET
                      </span>

                      <h3>32ft Refrigerated Truck</h3>

                      <span className="fleet-flip-hint">
                        Hover or tap to explore
                      </span>

                    </div>

                  </div>

                  {/* BACK SIDE */}

                  <div className="fleet-flip-face fleet-flip-back">

                    <div className="fleet-back-content">

                      <span className="fleet-back-eyebrow">
                        OUR VEHICLE
                      </span>

                      <h3>32ft Refrigerated Truck</h3>

                      <p>
                        Dedicated refrigerated transportation
                        for perishable and temperature-sensitive cargo.
                      </p>

                      <ul>
                        <li>32ft refrigerated truck</li>
                        <li>Temperature range from -22°C to ambient</li>
                        <li>Fruits and vegetables</li>
                        <li>Meat, poultry and frozen food</li>
                        <li>Pharmaceutical and sensitive cargo</li>
                      </ul>

                      <Link
                        to="/enquire/transport"
                        className="btn btn-primary fleet-quote-btn"
                        onClick={(event) => event.stopPropagation()}
                      >
                        Request a Quote
                      </Link>

                    </div>

                  </div>

                </div>
              </div>
            ))}

          </div>
        </section>

        {/* TEMPERATURE SUPPORT */}

        <section className="page-section fleet-temperature">

          <div className="section-heading">

            <span className="section-eyebrow">
              COLD CHAIN CAPABILITIES
            </span>

            <h2>Temperature-Controlled Transportation</h2>

            <p>
              Refrigerated transportation solutions for cargo
              requiring controlled temperature conditions.
            </p>

          </div>

          <div className="fleet-temperature-card">

            <h3>Flexible Temperature Support</h3>

            <p>
              Our 32ft refrigerated trucks support temperature
              requirements ranging from -22°C to ambient,
              depending on cargo specifications.
            </p>

            <div className="temperature-tags">
              <span className="temperature-tag">
                -22°C to Ambient
              </span>

              <span className="temperature-tag">
                Refrigerated Cargo
              </span>

              <span className="temperature-tag">
                Perishable Goods
              </span>
            </div>

          </div>

        </section>

        {/* CALL TO ACTION */}

        <section className="page-section">

          <div className="cta-banner fleet-cta">

            <span className="section-eyebrow">
              NEED REFRIGERATED TRANSPORT?
            </span>

            <h2>Let's Move Your Cargo Safely</h2>

            <p>
              Connect with Glacious Fresh for reliable
              32ft refrigerated transportation solutions.
            </p>

            <div className="hero-actions">

              <Link
                to="/enquire/transport"
                className="btn btn-primary"
              >
                Get a Transport Quote
              </Link>

              <Link
                to="/partner"
                className="btn btn-outline"
              >
                Partner With Us
              </Link>

            </div>

          </div>

        </section>

      </div>
    </main>
  );
}
