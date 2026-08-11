export default function SummaryCard({ label, value, alert = false }) {
  return (
    <div className={`summary-card${alert ? ' alert' : ''}`}>
      <div className="label">{label}</div>
      <div className="value">{value}</div>
    </div>
  );
}
