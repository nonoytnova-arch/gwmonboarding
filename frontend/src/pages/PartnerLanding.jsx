/*import { Link } from 'react-router-dom';

const CATEGORIES = [
  {
    icon: '📦', title: 'Client / Customer',
    text: 'You ship or receive cargo and want to book or manage freight with us.',
    docs: 'GST certificate, PAN card, registration proof'
  },
  {
    icon: '🚛', title: 'Transporter / Fleet Owner / Broker',
    text: 'You supply trucks — own fleet, attached vehicles, or as a broker/commission agent.',
    docs: 'GST certificate, PAN card, cancelled cheque, vehicle RC/insurance/fitness/permit, driver licences'
  },
  {
    icon: '🔧', title: 'Vendor',
    text: 'You supply non-freight services: fuel, tyres, spares, workshop, GPS/FASTag, cold storage, labour, packaging, insurance, etc.',
    docs: 'GST certificate, PAN card, cancelled cheque, price list/quotation'
  }
];

export default function PartnerLanding() {
  return (
    <div>
      <section className="hero-banner">
        <div className="container">
          <h1>Partner With Gale World Wide Movers</h1>
          <p>Register in three roles — here's what each one involves before you start.</p>
        </div>
      </section>

      <div className="container">
        <section className="page-section">
          <div className="cards-grid">
            {CATEGORIES.map((c) => (
              <div className="info-card" key={c.title}>
                <div className="icon">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <p className="text-sm text-muted mt-8"><strong>Typical documents:</strong> {c.docs}</p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <Link to="/register" className="btn btn-primary">Start Registration</Link>
          </div>

          <div className="placeholder-notice mt-24">
            Registration takes about 10–15 minutes depending on your role. Your progress is saved
            automatically, and you can resume anytime using your mobile number and an OTP.
          </div>
        </section>
      </div>
    </div>
  );
}
*/

import { Link } from 'react-router-dom';

const CATEGORIES = [
  {
    title: 'Client / Customer',
    text: 'You ship or receive cargo and want to book or manage freight with us.',
    docs: 'GST certificate, PAN card, registration proof'
  },
  {
    title: 'Transporter / Fleet Owner / Broker',
    text: 'You supply trucks — own fleet, attached vehicles, or as a broker/commission agent.',
    docs: 'GST certificate, PAN card, cancelled cheque, vehicle RC/insurance/fitness/permit, driver licences'
  },
  {
    title: 'Vendor',
    text: 'You supply non-freight services: fuel, tyres, spares, workshop, GPS/FASTag, cold storage, labour, packaging, insurance, etc.',
    docs: 'GST certificate, PAN card, cancelled cheque, price list/quotation'
  }
];

export default function PartnerLanding() {
  return (
    <div>
      <section className="hero-banner">
        <div className="container">
          <h1>Partner With Gale World Wide Movers</h1>
          <p>Register in three roles — here's what each one involves before you start.</p>
        </div>
      </section>

      <div className="container">
        <section className="page-section">
          <div className="cards-grid">
            {CATEGORIES.map((c) => (
              <div className="info-card" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <p className="text-sm text-muted mt-8">
                  <strong>Typical documents:</strong> {c.docs}
                </p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <Link to="/register" className="btn btn-primary">
              Start Registration
            </Link>
          </div>

          <div className="placeholder-notice mt-24">
            Registration takes about 10–15 minutes depending on your role. Your progress is saved
            automatically, and you can resume anytime using your mobile number and an OTP.
          </div>
        </section>
      </div>
    </div>
  );
}
