const Staff = require('../../models/Staff');

// Fetch all maintenance staff members, sorted alphabetically by name.
// Used by the admin to see who is available and to populate the assign dropdown.
async function getStaff() {
  return Staff.find().sort({ name: 1 }).lean();
}

module.exports = { getStaff };
