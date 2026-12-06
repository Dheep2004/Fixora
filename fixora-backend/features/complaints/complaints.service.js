const Complaint = require('../../models/Complaint');
const User = require('../../models/User');

// Keywords that trigger automatic High priority
const HIGH_KEYWORDS = ['spark', 'fire', 'leak', 'short circuit', 'shock', 'flood'];
// Keywords that trigger automatic Medium priority
const MEDIUM_KEYWORDS = ['not working', 'broken', 'overflow'];

// Compute priority from complaint title and description text.
// High: spark/fire/leak/short circuit/shock/flood
// Medium: not working/broken/overflow
// Low: everything else
function computePriority(title, description) {
  const text = ((title || '') + ' ' + (description || '')).toLowerCase();
  if (HIGH_KEYWORDS.some((k) => text.includes(k))) return 'High';
  if (MEDIUM_KEYWORDS.some((k) => text.includes(k))) return 'Medium';
  return 'Low';
}

// Valid complaint categories
const VALID_CATEGORIES = [
  'Electrical',
  'Plumbing',
  'Sanitation',
  'Classroom',
  'Lab equipment',
  'Hostel',
  'Other',
];

// Allowed status transitions: Pending -> In progress -> Resolved
const ALLOWED_TRANSITIONS = {
  Pending: ['In progress'],
  'In progress': ['Resolved'],
  Resolved: [],
};

// Throw a 422 error if a status transition is not allowed
function assertTransition(current, next) {
  if (!ALLOWED_TRANSITIONS[current]?.includes(next)) {
    const err = new Error(`Cannot transition from ${current} to ${next}`);
    err.status = 422;
    throw err;
  }
}

// Convert a Mongoose complaint document into a plain JSON object for the API response.
// Also resolves the reportedBy ObjectId into a reporter name where available.
function formatComplaint(doc) {
  if (!doc) return null;
  return {
    id: doc.code,
    title: doc.title,
    description: doc.description,
    category: doc.category,
    location: doc.location,
    priority: doc.priority,
    status: doc.status,
    assignedTo: doc.assignedTo,
    reportedBy: doc.reportedByName || null,
    createdAt: doc.createdAt,
    photos: doc.photos || [],
    comments: [],
  };
}

// Generate the next unique complaint code (C-1001, C-1002, ...) based on the latest created complaint.
async function nextCode() {
  const last = await Complaint.findOne().sort({ createdAt: -1 }).select('code');
  let n = 1000;
  if (last && last.code) {
    const match = String(last.code).match(/C-(\d+)/);
    if (match) n = parseInt(match[1], 10);
  }
  return 'C-' + (n + 1);
}

// Create a new complaint.
// Validates the category, auto-computes priority, generates a code, saves photos.
// Returns the formatted complaint with the reporter's name.
async function createComplaint({ title, description, category, location }, userId, photoFilenames = []) {
  if (!VALID_CATEGORIES.includes(category)) {
    const err = new Error(`Invalid category: ${category}`);
    err.status = 400;
    throw err;
  }

  const priority = computePriority(title, description);
  const code = await nextCode();

  const user = await User.findById(userId);
  const complaint = new Complaint({
    code,
    title,
    description,
    category,
    location,
    priority,
    status: 'Pending',
    assignedTo: null,
    reportedBy: userId,
    photos: photoFilenames,
  });
  await complaint.save();

  return {
    ...formatComplaint(complaint),
    reportedBy: user ? user.name : null,
  };
}

// Fetch a single complaint by its unique code.
// Students can only view complaints they reported; admins can view any.
async function getComplaintByCode(code, requestingUser) {
  const complaint = await Complaint.findOne({ code }).lean();
  if (!complaint) {
    const err = new Error('Complaint not found');
    err.status = 404;
    throw err;
  }

  if (requestingUser.role === 'student') {
    const isOwner = String(complaint.reportedBy) === String(requestingUser.id);
    if (!isOwner) {
      const err = new Error('Forbidden');
      err.status = 403;
      throw err;
    }
  }

  let reporterName = null;
  if (complaint.reportedBy) {
    const user = await User.findById(complaint.reportedBy).select('name');
    if (user) reporterName = user.name;
  }

  return {
    ...formatComplaint(complaint),
    reportedBy: reporterName,
  };
}

// List complaints with optional filters (status, category, priority) and pagination.
// If userId is provided, only returns that user's complaints (student view).
async function listComplaints({ status, category, priority, page = 1, limit = 20 }, userId = null) {
  const conditions = {};
  if (userId) conditions.reportedBy = userId;
  if (status) conditions.status = status;
  if (category) conditions.category = category;
  if (priority) conditions.priority = priority;

  const total = await Complaint.countDocuments(conditions);
  const pageNum = Math.max(1, parseInt(page) || 1);
  const limitNum = Math.max(1, parseInt(limit) || 20);
  const offset = (pageNum - 1) * limitNum;

  const rows = await Complaint.find(conditions)
    .sort({ createdAt: -1 })
    .skip(offset)
    .limit(limitNum)
    .lean();

  const data = [];
  for (const row of rows) {
    let reporterName = null;
    if (row.reportedBy) {
      const user = await User.findById(row.reportedBy).select('name');
      if (user) reporterName = user.name;
    }
    data.push({ ...formatComplaint(row), reportedBy: reporterName });
  }

  return {
    data,
    total,
    page: pageNum,
    totalPages: Math.ceil(total / limitNum),
  };
}

// Assign a complaint to a maintenance staff member.
// Validates staff exists, then sets assignedTo and moves Pending -> In progress.
async function assignStaff(code, staffKey) {
  const Staff = require('../../models/Staff');
  const staff = await Staff.findOne({ key: staffKey });
  if (!staff) {
    const err = new Error('Staff not found');
    err.status = 400;
    throw err;
  }

  const complaint = await Complaint.findOne({ code });
  if (!complaint) {
    const err = new Error('Complaint not found');
    err.status = 404;
    throw err;
  }

  const newStatus = complaint.status === 'Pending' ? 'In progress' : complaint.status;
  complaint.assignedTo = staffKey;
  complaint.status = newStatus;
  await complaint.save();

  return getComplaintByCode(code, { role: 'admin' });
}

// Update a complaint's status with valid transition checks (Pending -> In progress -> Resolved).
async function updateStatus(code, newStatus) {
  const complaint = await Complaint.findOne({ code });
  if (!complaint) {
    const err = new Error('Complaint not found');
    err.status = 404;
    throw err;
  }
  assertTransition(complaint.status, newStatus);
  complaint.status = newStatus;
  await complaint.save();
  return getComplaintByCode(code, { role: 'admin' });
}

// Escalate a complaint's priority to High.
async function escalate(code) {
  const complaint = await Complaint.findOne({ code });
  if (!complaint) {
    const err = new Error('Complaint not found');
    err.status = 404;
    throw err;
  }
  complaint.priority = 'High';
  await complaint.save();
  return getComplaintByCode(code, { role: 'admin' });
}

// Check for an existing open (non-resolved) complaint at the same location.
// Used to warn students about potential duplicates before submitting.
async function checkDuplicate(location) {
  const row = await Complaint.findOne({
    location: { $regex: new RegExp(`^${location.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i') },
    status: { $ne: 'Resolved' },
  });
  if (!row) return null;
  let reporterName = null;
  if (row.reportedBy) {
    const user = await User.findById(row.reportedBy).select('name');
    if (user) reporterName = user.name;
  }
  return { ...formatComplaint(row), reportedBy: reporterName };
}

// List available (unassigned, pending) complaints that staff can self-pick.
async function listAvailableComplaints() {
  const rows = await Complaint.find({ assignedTo: null, status: 'Pending' })
    .sort({ createdAt: -1 })
    .lean();

  const data = [];
  for (const row of rows) {
    let reporterName = null;
    if (row.reportedBy) {
      const user = await User.findById(row.reportedBy).select('name');
      if (user) reporterName = user.name;
    }
    data.push({ ...formatComplaint(row), reportedBy: reporterName });
  }
  return data;
}

// Staff self-assigns a complaint to themselves.
// Sets assignedTo to the staff user's name/key and moves status to In progress.
async function selfAssign(code, staffKey) {
  const complaint = await Complaint.findOne({ code });
  if (!complaint) {
    const err = new Error('Complaint not found');
    err.status = 404;
    throw err;
  }
  if (complaint.assignedTo) {
    const err = new Error('Complaint already assigned');
    err.status = 400;
    throw err;
  }

  complaint.assignedTo = staffKey;
  complaint.status = 'In progress';
  await complaint.save();

  return getComplaintByCode(code, { role: 'staff' });
}

// Admin updates a complaint's priority (High/Medium/Low).
async function updatePriority(code, priority) {
  const complaint = await Complaint.findOne({ code });
  if (!complaint) {
    const err = new Error('Complaint not found');
    err.status = 404;
    throw err;
  }
  if (!['High', 'Medium', 'Low'].includes(priority)) {
    const err = new Error('Invalid priority');
    err.status = 400;
    throw err;
  }
  complaint.priority = priority;
  await complaint.save();
  return getComplaintByCode(code, { role: 'admin' });
}
module.exports = {
  createComplaint,
  getComplaintByCode,
  listComplaints,
  listAvailableComplaints,
  assignStaff,
  selfAssign,
  updateStatus,
  updatePriority,
  escalate,
  checkDuplicate,
  assertTransition,
  nextCode,
  VALID_CATEGORIES,
  computePriority,
};
