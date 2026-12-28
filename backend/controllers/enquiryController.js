const db = require('../config/db');
const { isValidMobile } = require('../utils/validators');

// Public, single-submit enquiry forms from the corporate website. These are
// deliberately lightweight — no draft/resume, no OTP, no CAPTCHA, no file
// uploads — since they're a "someone is interested, have sales call them"
// signal, not a full partner registration. A genuinely interested enquirer
// still goes through the full Client/Transporter/Vendor wizard separately.

async function createTransportEnquiry(req, res) {
  try {
    const {
      name, mobile, email, companyName, pickupCity, pickupState,
      deliveryCity, deliveryState, cargoType, commodity, approxWeightMt,
      preferredDate, message
    } = req.body;

    if (!name || !mobile || !pickupCity || !deliveryCity || !cargoType) {
      return res.status(400).json({ message: 'Name, mobile, pickup city, delivery city and cargo type are required' });
    }
    if (!isValidMobile(mobile)) {
      return res.status(400).json({ message: 'Enter a valid 10-digit Indian mobile number' });
    }
    if (!['dry', 'reefer'].includes(cargoType)) {
      return res.status(400).json({ message: 'cargoType must be dry or reefer' });
    }

    const [result] = await db.query(
      `INSERT INTO transport_enquiries
         (name, mobile, email, company_name, pickup_city, pickup_state, delivery_city,
          delivery_state, cargo_type, commodity, approx_weight_mt, preferred_date, message)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name, mobile, email || null, companyName || null, pickupCity, pickupState || null,
        deliveryCity, deliveryState || null, cargoType, commodity || null,
        approxWeightMt || null, preferredDate || null, message || null
      ]
    );

    res.status(201).json({ id: result.insertId, message: 'Enquiry received. Our team will contact you shortly.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

async function createStorageEnquiry(req, res) {
  try {
    const {
      name, mobile, email, companyName, city, state, storageType,
      requiredCapacityMt, durationNeeded, commodity, message
    } = req.body;

    if (!name || !mobile || !city || !storageType) {
      return res.status(400).json({ message: 'Name, mobile, city and storage type are required' });
    }
    if (!isValidMobile(mobile)) {
      return res.status(400).json({ message: 'Enter a valid 10-digit Indian mobile number' });
    }
    if (!['frozen', 'chilled', 'ambient'].includes(storageType)) {
      return res.status(400).json({ message: 'storageType must be frozen, chilled or ambient' });
    }

    const [result] = await db.query(
      `INSERT INTO storage_enquiries
         (name, mobile, email, company_name, city, state, storage_type,
          required_capacity_mt, duration_needed, commodity, message)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name, mobile, email || null, companyName || null, city, state || null, storageType,
        requiredCapacityMt || null, durationNeeded || null, commodity || null, message || null
      ]
    );

    res.status(201).json({ id: result.insertId, message: 'Enquiry received. Our team will contact you shortly.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

module.exports = { createTransportEnquiry, createStorageEnquiry };
