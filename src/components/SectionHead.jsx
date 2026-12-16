export default function SectionHead({ num, label, title, sub }) {
  return (
    <div className="section-head reveal">
      <p className="section-label">
        <span className="section-num">{num}</span>
        <span className="section-line" aria-hidden="true"></span>
        {label}
      </p>
      <h2>{title}</h2>
      {sub ? <p className="section-sub">{sub}</p> : null}
    </div>
  );
}
