export function SectionDivider({ label }) {
  return (
    <div className="section-divider" style={{ gridColumn: "1 / -1" }}>
      <span>{label}</span>
    </div>
  );
}