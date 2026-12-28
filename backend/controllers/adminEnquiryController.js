const db = require('../config/db');

const VALID_STATUSES = ['new', 'contacted', 'quoted', 'converted', 'closed'];

async function listTransportEnquiries(req, res) {
  try {
    const { status, search } = req.query;
    const conditions = [];
    const params = [];
    if (status) { conditions.push('status = ?'); params.push(status); }
    if (search) {
      conditions.push('(name LIKE ? OR mobile LIKE ? OR company_name LIKE ? OR pickup_city LIKE ? OR delivery_city LIKE ?)');
      const like = `%${search}%`;
      params.push(like, like, like, like, like);
    }
    const sql = `SELECT * FROM transport_enquiries ${conditions.length ? 'WHERE ' + conditions.join(' AND ') : ''} ORDER BY created_at DESC`;
    const [rows] = await db.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

async function listStorageEnquiries(req, res) {
  try {
    const { status, search } = req.query;
    const conditions = [];
    const params = [];
    if (status) { conditions.push('status = ?'); params.push(status); }
    if (search) {
      conditions.push('(name LIKE ? OR mobile LIKE ? OR company_name LIKE ? OR city LIKE ?)');
      const like = `%${search}%`;
      params.push(like, like, like, like);
    }
    const sql = `SELECT * FROM storage_enquiries ${conditions.length ? 'WHERE ' + conditions.join(' AND ') : ''} ORDER BY created_at DESC`;
    const [rows] = await db.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

async function updateEnquiryStatus(table, req, res) {
  try {
    const { status } = req.body;
    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({ message: `status must be one of: ${VALID_STATUSES.join(', ')}` });
    }
    const [result] = await db.query(`UPDATE ${table} SET status = ? WHERE id = ?`, [status, req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Enquiry not found' });
    res.json({ message: 'Status updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

// `table` is never taken from user input — each route below passes a fixed
// literal string, so this is not an injectable code path.
const updateTransportStatus = (req, res) => updateEnquiryStatus('transport_enquiries', req, res);
const updateStorageStatus = (req, res) => updateEnquiryStatus('storage_enquiries', req, res);

module.exports = { listTransportEnquiries, listStorageEnquiries, updateTransportStatus, updateStorageStatus };
