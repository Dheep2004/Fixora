// Coloured label for priority (High/Medium/Low) or status (Pending/In progress/Resolved).
// Maps the text to a CSS class like `badge high`, `badge in-progress`, etc.
export default function Badge({ text }) {
  return <span className={`badge ${text.toLowerCase().replace(' ', '-')}`}>{text}</span>;
}
