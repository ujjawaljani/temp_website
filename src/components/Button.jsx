import { Link } from 'react-router-dom';

// Arrow-in-circle CTA used in hero banners.
export default function Button({ to, children, tone = 'blue', arrow = true }) {
  const icon = tone === 'blue' ? '/icons/arrow-white.svg' : '/icons/arrow-blue.svg';
  return (
    <Link to={to} className={`btn btn--${tone}`}>
      <span>{children}</span>
      {arrow && <img src={icon} alt="" width="17" height="17" />}
    </Link>
  );
}
