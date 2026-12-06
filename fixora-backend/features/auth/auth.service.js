const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../../models/User');

// Display labels for each role
const ROLE_LABELS = { student: 'Student', admin: 'Admin', staff: 'Staff' };

// Create a new user account.
// Returns { token, id, name, email, role, roleLabel } on success.
// Throws 400 if email already exists or validation fails.
async function registerUser(name, email, password, role) {
  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    const err = new Error('Email already in use');
    err.status = 400;
    throw err;
  }
  
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = new User({
    name,
    email: email.toLowerCase(),
    password: hashedPassword,
    role: role || 'student',
  });
  
  await user.save();
  
  // Sign a JWT valid for 7 days containing user id, name, and role
  const payload = { id: user._id, name: user.name, role: user.role };
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
  return {
    token,
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    roleLabel: ROLE_LABELS[user.role],
  };
}

// Authenticate a user by email and password.
// Returns { token, id, name, email, role, roleLabel } on success.
// Throws 401 if email is not found or password does not match.
async function loginUser(email, password) {
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    const err = new Error('Invalid email or password');
    err.status = 401;
    throw err;
  }
  // Sign a JWT valid for 7 days containing user id, name, and role
  const payload = { id: user._id, name: user.name, role: user.role };
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
  return {
    token,
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    roleLabel: ROLE_LABELS[user.role],
  };
}

// Fetch a user's profile by ID (excluding the password hash).
async function getProfile(userId) {
  const user = await User.findById(userId).select('name email role');
  if (!user) {
    const err = new Error('User not found');
    err.status = 404;
    throw err;
  }
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    roleLabel: ROLE_LABELS[user.role],
  };
}

module.exports = { registerUser, loginUser, getProfile };