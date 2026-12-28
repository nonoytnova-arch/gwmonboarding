/*export default function About() {
  return (
    <div>
      <section className="hero-banner sm">
        <div className="container">
          <h1>About Gale World Wide Movers</h1>
          <p>A pan-India road-freight (FTL) logistics company for temperature-controlled and dry cargo.</p>
        </div>
      </section>

      <div className="container">
        <section className="page-section">
          <div className="placeholder-notice">
            This page uses neutral placeholder copy where specific company history, leadership
            names, and milestones haven't been provided yet. Replace the sections below with your
            actual content — nothing here states a fact that wasn't given to us.
          </div>

          <h2>Who We Are</h2>
          <p className="text-muted">
            Gale World Wide Movers Pvt Ltd operates a 31-truck fleet specialising in both
            temperature-controlled (reefer) and dry cargo road freight across India, serving
            clients who ship fruits, meat, chicken, frozen food, pharma, FMCG, and dry goods.
          </p>

          <h2 className="mt-24">Our Mission</h2>
          <p className="text-muted">
            [Add your mission statement here — what GWM aims to deliver for clients, transporters,
            and vendors in the logistics ecosystem.]
          </p>

          <h2 className="mt-24">Our Approach</h2>
          <div className="cards-grid mt-16">
            <div className="info-card">
              <div className="icon">🌡️</div>
              <h3>Cold Chain Integrity</h3>
              <p>Temperature-controlled transport built for sensitive, perishable cargo.</p>
            </div>
            <div className="info-card">
              <div className="icon">🤝</div>
              <h3>Partner Network</h3>
              <p>A structured onboarding process for clients, transporters, and vendors alike.</p>
            </div>
            <div className="info-card">
              <div className="icon">📋</div>
              <h3>Compliance First</h3>
              <p>GSTIN, PAN, and document verification built into every registration.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
*/






import { Link } from 'react-router-dom';

const COMPANY_VALUES = [
  {
    title: 'Reliability',
    text: 'We focus on dependable transportation coordination and clear communication with our customers.'
  },
  {
    title: 'Professionalism',
    text: 'We approach every shipment and business relationship with responsibility and care.'
  },
  {
    title: 'Partnership',
    text: 'We value long-term relationships with customers, transport partners and international logistics networks.'
  },
  {
    title: 'Commitment',
    text: 'We work to understand each customer’s requirements and coordinate practical logistics solutions.'
  }
];

const INDUSTRIES = [
  'Fruits & Vegetables',
  'Meat & Poultry',
  'Frozen Food',
  'Pharmaceuticals',
  'FMCG',
  'General Goods'
];

export default function About() {
  return (
    <main className="about-page">

      {/* HERO SECTION */}

      <section className="hero-banner sm about-hero">
        <div className="container">
          <span className="section-eyebrow">
            OUR COMPANY
          </span>

          <h1>About Gale World Wide Movers</h1>

          <p>
            A legacy of trust, domestic transportation capabilities
            and international logistics partnerships.
          </p>

          <div className="hero-actions about-hero-actions">
            <Link to="/enquire/transport" className="btn btn-primary">
              Request a Quote
            </Link>

            <a
              href="https://www.galebestways.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Explore Gale Bestways
            </a>
          </div>
        </div>
      </section>

      <div className="container">

        {/* COMPANY INTRODUCTION */}

        <section className="page-section about-story">

          <div className="about-story-content">

            <div className="section-heading">
              <span className="section-eyebrow">
                WHO WE ARE
              </span>

              <h2>A Trusted Name in Logistics</h2>
            </div>

            <p>
              Gale World Wide Movers Pvt. Ltd. is a logistics and
              transportation company built on a legacy of trust
              dating back to 1956. We focus on connecting businesses
              with practical transportation solutions and dependable
              logistics partnerships.
            </p>

            <p>
              Our domestic operations include refrigerated road
              transportation through Glacious Fresh, our dedicated
              cold-chain brand. We support businesses transporting
              perishable and temperature-sensitive cargo across India.
            </p>

            <p>
              Through our wider logistics partnerships, we also
              help coordinate transportation requirements beyond
              India, connecting customers with international
              logistics support.
            </p>

            <a
              href="https://www.glaciousfresh.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="about-text-link"
            >
              Discover Glacious Fresh
            </a>

          </div>

          <div className="about-story-highlight">
            <span className="about-highlight-label">
              OUR LEGACY
            </span>

            <strong>1956</strong>

            <h3>A Legacy of Trust</h3>

            <p>
              Built on relationships, service and a commitment
              to keeping businesses connected.
            </p>
          </div>

        </section>

        {/* OUR BUSINESS */}

        <section className="page-section about-business">

          <div className="section-heading">
            <span className="section-eyebrow">
              OUR BUSINESS
            </span>

            <h2>One Network, Connected Solutions</h2>

            <p>
              Our company and dedicated cold-chain brand work
              together to support different logistics requirements.
            </p>
          </div>

          <div className="about-business-grid">

            <article className="about-business-card">
              <span className="about-card-label">
                PARENT COMPANY
              </span>

              <h3>Gale World Wide Movers Pvt. Ltd.</h3>

              <p>
                Our wider logistics business focuses on
                transportation coordination, customer relationships
                and international logistics partnerships.
              </p>

              <a
                href="https://www.galebestways.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="about-text-link"
              >
                Visit Gale Bestways
              </a>
            </article>

            <article className="about-business-card">
              <span className="about-card-label">
                COLD-CHAIN BRAND
              </span>

              <h3>Glacious Fresh</h3>

              <p>
                Our dedicated cold-chain brand focuses on 32ft
                refrigerated road transportation for perishable
                and temperature-sensitive cargo throughout India.
              </p>

              <a
                href="https://www.glaciousfresh.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="about-text-link"
              >
                Visit Glacious Fresh
              </a>
            </article>

          </div>

        </section>

        {/* DOMESTIC TRANSPORTATION */}

        <section className="page-section about-transport">

          <div className="about-transport-content">

            <div className="section-heading">
              <span className="section-eyebrow">
                DOMESTIC OPERATIONS
              </span>

              <h2>32ft Refrigerated Transportation Across India</h2>
            </div>

            <p>
              Our refrigerated road transportation operations
              are focused exclusively on 32ft refrigerated trucks.
              We support domestic cargo movement across different
              Indian states and regions, helping businesses connect
              their supply points with delivery destinations.
            </p>

            <p>
              From Jammu and Kashmir to Maharashtra, Delhi,
              Haryana and other parts of India, our transportation
              coordination is shaped around cargo requirements
              and customer destinations.
            </p>

            <Link
              to="/fleet"
              className="btn btn-primary about-section-btn"
            >
              Explore Our Fleet
            </Link>

          </div>

          <div className="about-transport-panel">
            <span className="about-panel-label">
              OUR VEHICLE CATEGORY
            </span>

            <h3>32ft Refrigerated Truck</h3>

            <p>
              Dedicated refrigerated road transportation
              for temperature-sensitive cargo.
            </p>

            <div className="about-transport-divider" />

            <span className="about-panel-label">
              OPERATING FOCUS
            </span>

            <h3>Across India</h3>

            <p>
              Domestic road transportation and regional
              logistics coordination.
            </p>
          </div>

        </section>

        {/* INTERNATIONAL PARTNERSHIPS */}

        <section className="page-section about-global">

          <div className="section-heading">
            <span className="section-eyebrow">
              INTERNATIONAL NETWORK
            </span>

            <h2>Beyond Borders Through Partnerships</h2>

            <p>
              Our international logistics reach is supported
              through business relationships and logistics partners.
            </p>
          </div>

          <div className="about-global-panel">

            <h3>Connected Through Trusted Partners</h3>

            <p>
              Gale World Wide Movers works with international
              logistics partners to support customers whose
              transportation requirements extend beyond India.
              Through these relationships, we help coordinate
              logistics requirements across international
              destinations.
            </p>

            <p>
              Our own refrigerated road transportation focus
              remains within India, while international
              requirements are supported through our partner network.
            </p>

          </div>

        </section>

        {/* COLD STORAGE */}

        <section className="page-section about-storage">

          <div className="section-heading">
            <span className="section-eyebrow">
              COLD-CHAIN SUPPORT
            </span>

            <h2>Cold Storage Coordination</h2>

            <p>
              Supporting storage requirements through our
              cold-storage partner network.
            </p>
          </div>

          <div className="about-storage-card">

            <h3>Storage Solutions Through Partners</h3>

            <p>
              We connect businesses with cold-storage partners
              for short-term and long-term storage requirements.
              This coordination can support products such as
              fruits, vegetables, meat, poultry, frozen food
              and other suitable temperature-sensitive cargo.
            </p>

            <Link
              to="/enquire/storage"
              className="btn btn-primary about-section-btn"
            >
              Enquire About Cold Storage
            </Link>

          </div>

        </section>

        {/* INDUSTRIES */}

        <section className="page-section about-industries">

          <div className="section-heading">
            <span className="section-eyebrow">
              WHO WE SUPPORT
            </span>

            <h2>Industries We Serve</h2>

            <p>
              Transportation and logistics coordination
              for a variety of business and cargo requirements.
            </p>
          </div>

          <div className="about-industries-grid">
            {INDUSTRIES.map((industry, index) => (
              <div className="about-industry-item" key={industry}>
                <span className="about-industry-number">
                  0{index + 1}
                </span>

                <h3>{industry}</h3>
              </div>
            ))}
          </div>

          <div className="about-industries-link">
            <Link to="/industries" className="btn btn-outline">
              Explore Industries
            </Link>
          </div>

        </section>

        {/* COMPANY VALUES */}

        <section className="page-section about-values">

          <div className="section-heading">
            <span className="section-eyebrow">
              WHAT GUIDES US
            </span>

            <h2>Our Values</h2>

            <p>
              The principles that shape our approach to
              customers, partners and logistics operations.
            </p>
          </div>

          <div className="about-values-grid">

            {COMPANY_VALUES.map((value, index) => (
              <article className="about-value-card" key={value.title}>
                <span className="about-value-number">
                  0{index + 1}
                </span>

                <h3>{value.title}</h3>

                <p>{value.text}</p>
              </article>
            ))}

          </div>

        </section>

        {/* EXPLORE OUR WEBSITES */}

        <section className="page-section about-websites">

          <div className="section-heading">
            <span className="section-eyebrow">
              EXPLORE OUR NETWORK
            </span>

            <h2>Discover More About Our Businesses</h2>

            <p>
              Visit our company websites to learn more about
              our wider logistics network and dedicated
              cold-chain transportation services.
            </p>
          </div>

          <div className="about-websites-grid">

            <article className="about-website-card">
              <span className="about-card-label">
                COMPANY WEBSITE
              </span>

              <h3>Gale Bestways</h3>

              <p>
                Learn more about our wider company background
                and logistics network.
              </p>

              <a
                href="https://www.galebestways.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Visit Website
              </a>
            </article>

            <article className="about-website-card">
              <span className="about-card-label">
                COLD-CHAIN BRAND
              </span>

              <h3>Glacious Fresh</h3>

              <p>
                Explore our refrigerated transportation
                and cold-chain logistics services.
              </p>

              <a
                href="https://www.glaciousfresh.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Visit Website
              </a>
            </article>

          </div>

        </section>

        {/* FINAL CTA */}

        <section className="page-section">

          <div className="cta-banner about-cta">

            <span className="section-eyebrow">
              LET'S WORK TOGETHER
            </span>

            <h2>Let's Move Your Business Forward</h2>

            <p>
              Whether you need domestic refrigerated transportation,
              cold-storage coordination or international logistics
              support through our partners, connect with our team.
            </p>

            <div className="hero-actions about-cta-actions">

              <Link
                to="/enquire/transport"
                className="btn btn-primary"
              >
                Request a Transport Quote
              </Link>

              <Link
                to="/contact"
                className="btn btn-outline"
              >
                Contact Us
              </Link>

            </div>

          </div>

        </section>

      </div>
    </main>
  );
}


