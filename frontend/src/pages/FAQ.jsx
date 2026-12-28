import { useState } from 'react';

const FAQS = [
  { q: 'Who can register with Gale World Wide Movers?', a: 'Three types of partners: Clients (consignors, consignees, or billing parties who ship cargo), Transporters/Fleet Owners/Brokers (who supply trucks), and Vendors (non-freight suppliers like fuel, tyres, workshops, or cold storage services).' },
  { q: 'What documents do I need to register?', a: 'This depends on your role, but generally includes your GST certificate, PAN card, and registration proof. Transporters also need vehicle RC/insurance/fitness/permit documents and driver licences. The registration form will show exactly what\'s needed for your role.' },
  { q: 'Can I save my registration and finish it later?', a: 'Yes — your progress is saved automatically as you fill in the form. You can resume anytime using your mobile number and a one-time OTP.' },
  { q: 'How long does approval take?', a: 'Our team reviews every submission individually. You\'ll see your status (Submitted, Under Review, Need More Info, Approved, or Rejected) and receive updates as it progresses.' },
  { q: 'I just want a quote — do I need to register?', a: 'No — use our Transport Quote or Cold Storage Enquiry forms for a quick, no-registration-required request. Registration is only needed if you want to become an ongoing partner.' }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div>
      <section className="hero-banner sm">
        <div className="container">
          <h1>Frequently Asked Questions</h1>
        </div>
      </section>

      <div className="container" style={{ maxWidth: 720 }}>
        <section className="page-section">
          {FAQS.map((item, index) => (
            <div className="faq-item" key={item.q}>
              <button
                className="faq-question"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
              >
                <span>{item.q}</span>
                <span>{openIndex === index ? '−' : '+'}</span>
              </button>
              {openIndex === index && <div className="faq-answer">{item.a}</div>}
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
