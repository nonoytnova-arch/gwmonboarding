import { useEffect, useState } from 'react';
import { api } from '../../services/api';
import StateMessage from '../../components/StateMessage';

const STATUS_OPTIONS = ['new', 'contacted', 'quoted', 'converted', 'closed'];

export default function AdminStorageEnquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({ status: '', search: '' });
  const [updatingId, setUpdatingId] = useState(null);

  function load() {
    setLoading(true);
    api.getStorageEnquiries(filters)
      .then(setEnquiries)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(load, [filters.status]);

  async function handleStatusChange(id, status) {
    setUpdatingId(id);
    try {
      await api.updateStorageEnquiryStatus(id, status);
      setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
    } catch (err) {
      alert(err.message);
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div>
      <div className="admin-toolbar">
        <h2 style={{ margin: 0 }}>Storage Enquiries</h2>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); load(); }} className="filter-bar">
        <select value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
          <option value="">All statuses</option>
          {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <input
          type="text" placeholder="Search name, mobile, company, city..."
          value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          style={{ minWidth: 240 }}
        />
        <button type="submit" className="btn btn-outline btn-sm">Search</button>
      </form>

      {loading ? (
        <StateMessage type="loading" title="Loading enquiries..." />
      ) : error ? (
        <StateMessage type="error" title="Couldn't load enquiries" description={error} />
      ) : enquiries.length === 0 ? (
        <StateMessage type="empty" title="No enquiries yet" />
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th><th>Mobile</th><th>Company</th><th>City</th>
                <th>Type</th><th>Capacity (MT)</th><th>Date</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.map((e) => (
                <tr key={e.id}>
                  <td>{e.name}</td>
                  <td>{e.mobile}</td>
                  <td>{e.company_name || '—'}</td>
                  <td>{e.city}</td>
                  <td>{e.storage_type}</td>
                  <td>{e.required_capacity_mt || '—'}</td>
                  <td>{new Date(e.created_at).toLocaleDateString()}</td>
                  <td>
                    <div className="flex items-center gap-8">
                      <span className={`badge badge-${e.status}`}>{e.status}</span>
                      <select
                        className="status-select"
                        value={e.status}
                        disabled={updatingId === e.id}
                        onChange={(ev) => handleStatusChange(e.id, ev.target.value)}
                      >
                        {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
