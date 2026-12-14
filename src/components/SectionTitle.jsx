// "——— TITLE ———" divider heading used across pages.
export default function SectionTitle({ children, tone = 'dark', font = 'inter', id, className = '' }) {
  return (
    <div id={id} className={`section-title section-title--${tone} section-title--${font} ${className}`}>
      <span className="line" />
      <h2>{children}</h2>
      <span className="line" />
    </div>
  );
}
