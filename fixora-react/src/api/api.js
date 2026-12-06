// API layer - every page talks to the backend ONLY through the `api` object.
// Connects to the real Node/Express + MongoDB backend at http://localhost:5000/api

const API_BASE = 'http://localhost:5000/api';

function authHeaders() {
  const user = JSON.parse(localStorage.getItem('fixoraUser'));
  const headers = {};
  if (user && user.token) headers.Authorization = 'Bearer ' + user.token;
  return headers;
}

async function http(method, path, body) {
  const isFormData = body instanceof FormData;
  const headers = { ...authHeaders() };
  if (!isFormData) headers['Content-Type'] = 'application/json';

  const res = await fetch(API_BASE + path, {
    method,
    headers,
    body: isFormData ? body : body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(text || 'Request failed: ' + res.status);
  }
  return res.json();
}

export const api = {
  // POST /auth/register  -> { token, id, name, email, role, roleLabel }
  register(name, email, password, role) {
    return http('POST', '/auth/register', { name, email, password, role });
  },

  // POST /auth/login  -> { token, id, name, email, role, roleLabel }
  login(email, password, role) {
    return http('POST', '/auth/login', { email, password, role });
  },

  // GET /complaints  (admin: all complaints) -> { data, total, ... }
  getComplaints() {
    return http('GET', '/complaints').then((r) => r.data);
  },

  // GET /complaints/mine  (student: complaints reported by logged-in user)
  getMyComplaints() {
    return http('GET', '/complaints/mine').then((r) => r.data);
  },

  // GET /complaints/:id  -> complaint object
  getComplaint(id) {
    return http('GET', '/complaints/' + id);
  },

  // POST /complaints  -> created complaint (send as FormData when uploading photos)
  createComplaint(data) {
    const form = new FormData();
    form.append('title', data.title);
    form.append('description', data.description);
    form.append('category', data.category);
    form.append('location', data.location);
    if (data.photos) {
      for (const file of data.photos) {
        form.append('photos', file);
      }
    }
    return http('POST', '/complaints', form);
  },

  // POST /complaints/check-duplicate  -> similar open complaint or null
  checkDuplicate(location) {
    return http('POST', '/complaints/check-duplicate', { location });
  },

  // PATCH /complaints/:id/assign  body: { staff }
  assignStaff(id, staff) {
    return http('PATCH', '/complaints/' + id + '/assign', { staff });
  },

  // PATCH /complaints/:id/status  body: { status }
  updateStatus(id, status) {
    return http('PATCH', '/complaints/' + id + '/status', { status });
  },

  // POST /complaints/:id/escalate
  escalate(id) {
    return http('POST', '/complaints/' + id + '/escalate');
  },

  // GET /staff  -> array of { name, trade, phone, key }
  getStaff() {
    return http('GET', '/staff');
  },

  // GET /reports/recurring  -> array of strings
  getRecurringIssues() {
    return http('GET', '/reports/recurring');
  },
};