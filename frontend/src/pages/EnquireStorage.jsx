import { useState } from 'react';
import { api } from '../services/api';

const emptyForm = {
  name: '', mobile: '', email: '', companyName: '', city: '', state: '',
  storageType: '', requiredCapacityMt: '', durationNeeded: '', commodity: '', message: ''
};

export default function EnquireStorage() {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!form.name || !form.mobile || !form.city || !form.storageType) {
      setError('Please fill in all required fields.');
      return;
    }
    setSubmitting(true);
    try {
      await api.submitStorageEnquiry(form);
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="container" style={{ maxWidth: 520, textAlign: 'center', padding: '56px 18px' }}>
        <div style={{ fontSize: 44 }}>✅</div>
        <h2>Enquiry Received</h2>
        <p className="text-muted">Our team will contact you shortly to discuss your cold storage requirement.</p>
      </div>
    );
  }

  return (
    <div>
      <section className="hero-banner sm">
        <div className="container">
          <h1>Cold Storage Enquiry</h1>
          <p>Tell us about your storage needs and we'll connect you with our partner network.</p>
        </div>
      </section>

      <div className="container" style={{ maxWidth: 560 }}>
        <section className="page-section">
          <form onSubmit={handleSubmit} className="card card-pad">
            <div className="field-row">
              <div className="field-group">
                <label className="field-label">Name<span className="required">*</span></label>
                <input className="field-input" name="name" value={form.name} onChange={handleChange} required />
              </div>
              <div className="field-group">
                <label className="field-label">Mobile<span className="required">*</span></label>
                <input className="field-input" type="tel" name="mobile" maxLength={10} value={form.mobile} onChange={handleChange} required />
              </div>
            </div>
            <div className="field-row">
              <div className="field-group">
                <label className="field-label">Email</label>
                <input className="field-input" type="email" name="email" value={form.email} onChange={handleChange} />
              </div>
              <div className="field-group">
                <label className="field-label">Company Name</label>
                <input className="field-input" name="companyName" value={form.companyName} onChange={handleChange} />
              </div>
            </div>
            <div className="field-row">
              <div className="field-group">
                <label className="field-label">City<span className="required">*</span></label>
                <input className="field-input" name="city" value={form.city} onChange={handleChange} required />
              </div>
              <div className="field-group">
                <label className="field-label">State</label>
                <input className="field-input" name="state" value={form.state} onChange={handleChange} />
              </div>
            </div>
            <div className="field-group">
              <label className="field-label">Storage Type<span className="required">*</span></label>
              <select className="field-select" name="storageType" value={form.storageType} onChange={handleChange} required>
                <option value="">Select...</option>
                <option value="frozen">Frozen</option>
                <option value="chilled">Chilled</option>
                <option value="ambient">Ambient</option>
              </select>
            </div>
            <div className="field-row">
              <div className="field-group">
                <label className="field-label">Required Capacity (MT)</label>
                <input className="field-input" type="number" name="requiredCapacityMt" value={form.requiredCapacityMt} onChange={handleChange} />
              </div>
              <div className="field-group">
                <label className="field-label">Duration Needed</label>
                <input className="field-input" name="durationNeeded" value={form.durationNeeded} onChange={handleChange} placeholder="e.g. 3 months" />
              </div>
            </div>
            <div className="field-group">
              <label className="field-label">Commodity</label>
              <input className="field-input" name="commodity" value={form.commodity} onChange={handleChange} />
            </div>
            <div className="field-group">
              <label className="field-label">Additional Message</label>
              <textarea className="field-textarea" name="message" value={form.message} onChange={handleChange} />
            </div>

            {error && <p className="field-error mb-16">{error}</p>}
            <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Enquiry'}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
