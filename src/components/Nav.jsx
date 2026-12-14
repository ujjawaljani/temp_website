import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES, EXTERNAL } from '../links.js';

const items = [
  ['Home', ROUTES.home],
  ['Products', ROUTES.products],
  ['About Us', ROUTES.about],
  ['Contact Us', ROUTES.contact],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="nav">
      <div className="nav__inner">
        <Link to={ROUTES.home} className="nav__logo" onClick={close} aria-label="1Pay home">
          <img src="/icons/logo-nav.svg" alt="1Pay" width="18" height="42" />
        </Link>
        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {items.map(([label, to]) => (
            <Link key={label} to={to} onClick={close}>{label}</Link>
          ))}
          <a className="nav__signup nav__signup--mobile" href={EXTERNAL.signUp} target="_blank" rel="noopener noreferrer">Sign up</a>
        </nav>
        <a className="nav__signup" href={EXTERNAL.signUp} target="_blank" rel="noopener noreferrer">Sign up</a>
        <button className="nav__burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
