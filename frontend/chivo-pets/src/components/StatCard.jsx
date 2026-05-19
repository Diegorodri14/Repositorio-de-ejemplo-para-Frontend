function StatCard({ icon, label, value }) {
  return (
    <article className="stat-card">
      <i className={`bi ${icon}`} />
      <strong>{value}</strong>
      <span>{label}</span>
    </article>
  );
}

export default StatCard;
