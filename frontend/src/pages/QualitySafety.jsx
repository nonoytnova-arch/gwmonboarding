/*
const PRACTICES = [
  { icon: '📄', title: 'Document Verification', text: 'GSTIN (with check-digit validation), PAN, and compliance documents are verified during onboarding.' },
  { icon: '🚚', title: 'Vehicle Compliance Tracking', text: 'Insurance, fitness, permit, and PUC expiry dates are tracked for every registered vehicle.' },
  { icon: '🪪', title: 'Driver Verification', text: 'Driving licence details are collected and tracked for expiry for every registered driver.' },
  { icon: '🔒', title: 'Data Protection', text: "Sensitive data (bank details, ID numbers) is encrypted at rest, and only the last 4 digits of any ID proof are ever stored, in line with India's DPDP Act 2023." }
];

export default function QualitySafety() {
  return (
    <div>
      <section className="hero-banner sm">
        <div className="container">
          <h1>Quality &amp; Safety</h1>
          <p>How we verify partners and track compliance across our network.</p>
        </div>
      </section>

      <div className="container">
        <section className="page-section">
          <div className="placeholder-notice">
            The practices below describe what our onboarding and admin systems actually track and
            enforce. Specific certifications (ISO, FSSAI, etc.) haven't been provided — add any
            real certifications your company holds here.
          </div>
          <div className="cards-grid">
            {PRACTICES.map((p) => (
              <div className="info-card" key={p.title}>
                <div className="icon">{p.icon}</div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
*/

const PRACTICES = [
  {
    title: 'Document Verification',
    text: 'GSTIN, PAN, and other required compliance documents are reviewed during the onboarding process.'
  },
  {
    title: 'Vehicle Compliance Tracking',
    text: 'Insurance, fitness certificates, permits, and PUC expiry dates are tracked for registered vehicles.'
  },
  {
    title: 'Driver Verification',
    text: 'Driving licence details are collected and monitored to keep driver records up to date.'
  },
  {
    title: 'Data Protection',
    text: 'We focus on protecting sensitive business and personal information through appropriate data-handling practices.'
  }
];

export default function QualitySafety() {
  return (
    <div className="quality-safety-page">

      {/* Hero Section */}
      <section className="hero-banner sm">
        <div className="container">
          <h1>Quality &amp; Safety</h1>
          <p>
            Our approach to documentation, vehicle compliance,
            driver verification, and responsible data handling.
          </p>
        </div>
      </section>

      <div className="container">
        <section className="page-section">

          {/* Quality and Safety Practices */}
          <div className="quality-practices-heading">
            <span className="contact-eyebrow">
              OUR COMMITMENT
            </span>

            <h2>Quality Across Every Journey</h2>

            <p>
              We emphasize proper documentation, compliance
              monitoring, and responsible practices throughout
              our logistics network.
            </p>
          </div>

          <div className="quality-practices-grid">
            {PRACTICES.map((practice, index) => (
              <div
                className="quality-practice-card"
                key={practice.title}
              >
                <span className="quality-practice-number">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <h3>{practice.title}</h3>

                <p>{practice.text}</p>
              </div>
            ))}
          </div>

        </section>
      </div>
    </div>
  );
}
