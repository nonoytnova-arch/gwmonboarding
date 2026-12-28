


import { Link } from 'react-router-dom';

export default function Contact() {
  return (
    <div className="contact-page">

      {}
      <section className="hero-banner sm">
        <div className="container">
          <h1>Contact Us</h1>
          <p>
            Let's connect. Reach out to us for transportation,
            cold-chain solutions, partnerships, or general enquiries.
          </p>
        </div>
      </section>

      <div className="container">
        <section className="page-section">

          {}
          <div className="contact-info-grid">

            <div className="contact-info-card">
              <span className="contact-card-label">GET IN TOUCH</span>
              <h3>Phone</h3>
              <a href="tel:+919560674817">
                +91 95606 74817
              </a>
              <p>Contact our team for business enquiries and assistance.</p>
            </div>

            <div className="contact-info-card">
              <span className="contact-card-label">WRITE TO US</span>
              <h3>Email</h3>
              <a href="mailto:rekha@galebestways.com">
                rekha@galebestways.com
              </a>
              <p>Send us your questions, requirements, and proposals.</p>
            </div>

            <div className="contact-info-card">
              <span className="contact-card-label">OUR REGISTERED OFFICE</span>
              <h3>Office Address</h3>
              <p className="contact-address">
                Gale House, 5NH/87,<br />
                Near DM Hospital,<br />
                N.I.T. Faridabad - 121001,<br />
                Haryana, India.
              </p>
              <p>We look forward to welcoming you.</p>
            </div>

          </div>

          {}
          <div className="contact-enquiry-panel">
            <div>
              <span className="contact-eyebrow">
                LET'S WORK TOGETHER
              </span>

              <h2>Have a specific requirement?</h2>

              <p>
                Whether you need reliable transportation or
                cold-storage support, choose the enquiry form
                that best matches your requirement.
              </p>
            </div>

            <div className="contact-enquiry-actions">
              <Link
                to="/enquire/transport"
                className="btn btn-primary"
              >
                Transport Quote Enquiry
              </Link>

              <Link
                to="/enquire/storage"
                className="btn btn-outline"
              >
                Cold Storage Enquiry
              </Link>
            </div>
          </div>

          {}
          <section className="contact-location">

            <div className="contact-location-heading">
              <span className="contact-eyebrow">FIND US</span>

              <h2>Our Location</h2>

              <p>
                Visit Gale House, our office in N.I.T. Faridabad,
                Haryana.
              </p>
            </div>

            <div className="contact-map-wrapper">
              <iframe
                title="Gale World Wide Movers Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d295.86525386335694!2d77.30587349517673!3d28.403628596801784!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cddb73367d6d9%3A0x668023519714a54c!2sD.M%20Hospital!5e0!3m2!1sen!2sin!4v1786335450771!5m2!1sen!2sin"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="contact-map-address">
              Gale House, 5NH/87, Near DM Hospital,
              N.I.T. Faridabad - 121001, Haryana, India.
            </div>

          </section>

        </section>
      </div>
    </div>
  );
}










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

      {}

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

        {}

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
                aria-label={`32ft Refrigerated Truck ${index + 1}. ${
                  flippedCard === index
                    ? 'Show truck photo'
                    : 'Show vehicle details'
                }`}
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
                        Hover or tap to explore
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

        {}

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

        {}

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
*/