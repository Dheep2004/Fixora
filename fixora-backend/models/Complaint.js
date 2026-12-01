const mongoose = require('mongoose');

// Complaint schema representing a single maintenance issue reported on campus.
// Each complaint has a unique code (C-####), status workflow, priority, and optional staff assignment.
const complaintSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, index: true }, // e.g. C-1001
    title: { type: String, required: true }, // short issue title
    description: { type: String, required: true }, // detailed description
    category: {
      type: String,
      required: true,
      enum: [
        'Electrical',
        'Plumbing',
        'Sanitation',
        'Classroom',
        'Lab equipment',
        'Hostel',
        'Other',
      ],
    },
    location: { type: String, required: true }, // e.g. "Lab 3, Block A"
    priority: { type: String, enum: ['High', 'Medium', 'Low'], required: true }, // auto-computed on create
    status: {
      type: String,
      enum: ['Pending', 'In progress', 'Resolved'],
      default: 'Pending',
    },
    assignedTo: { type: String, default: null }, // staff key (e.g. "R. Kumar (Plumber)")
    reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // student who filed it
    photos: [{ filename: String, mimetype: String }], // uploaded supporting images
  },
  { timestamps: true } // createdAt and updatedAt
);

// Indexes for faster queries on common filter fields
complaintSchema.index({ status: 1 });
complaintSchema.index({ reportedBy: 1 });
complaintSchema.index({ location: 1 });

module.exports = mongoose.model('Complaint', complaintSchema);
