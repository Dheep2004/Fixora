const Complaint = require('../../models/Complaint');

// Find locations that have more than one open (non-resolved) complaint.
// Uses MongoDB aggregation to group by lowercase location and filter groups with count > 1.
// Results are sorted by count descending to highlight the most recurring problems.
async function getRecurring() {
  const rows = await Complaint.aggregate([
    { $match: { status: { $ne: 'Resolved' } } },
    {
      $group: {
        _id: { $toLower: '$location' },
        location: { $first: '$location' },
        n: { $sum: 1 },
      },
    },
    { $match: { n: { $gt: 1 } } },
    { $sort: { n: -1 } },
  ]);

  return rows.map((r) => `${r.location}: ${r.n} open complaint${r.n !== 1 ? 's' : ''}`);
}

module.exports = { getRecurring };
