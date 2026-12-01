const mongoose = require('mongoose');

// Staff schema for maintenance personnel (plumber, electrician, AV technician, housekeeping, etc.)
// The `key` field is used to link staff to complaints via assignedTo.
const staffSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    trade: { type: String, required: true },
    phone: { type: String, required: true },
    key: { type: String, required: true, unique: true }, // display key used in complaint assignment
  },
  { timestamps: true }
);

module.exports = mongoose.model('Staff', staffSchema);
