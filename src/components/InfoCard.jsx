export default function InfoCard({ label, children }) {
  return <div className="info-card"><span className="eyebrow">{label}</span><div>{children}</div></div>;
}