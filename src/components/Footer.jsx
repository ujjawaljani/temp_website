import { Link } from 'react-router-dom';
import { ROUTES, EXTERNAL } from '../links.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__main">
        <div className="footer__cols">
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link to={ROUTES.about}>About Us</Link></li>
              {/* The source site has no destination for these two entries. */}
              <li><span className="footer__muted">Terms &amp; Conditions</span></li>
              <li><span className="footer__muted">Privacy Policy</span></li>
              <li><Link to={ROUTES.escalation}>Grievance Redressal</Link></li>
              <li><Link to={ROUTES.escalation}>Merchant Onboarding Policy</Link></li>
              <li><Link to={ROUTES.escalation}>Refund Policy</Link></li>
              <li><Link to={ROUTES.contact}>Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h4>Products</h4>
            <ul>
              <li><Link to={ROUTES.netc}>NETC Switch</Link></li>
              <li><Link to={ROUTES.paymentAggregator}>Payment Aggregator</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer__brand">
          <img className="footer__logo" src="/icons/logo-footer.svg" alt="1Pay" width="48" height="110" />
          <p className="footer__cin">CIN: U74999MH2019PTC320148</p>
          <div className="footer__social">
            <a href={EXTERNAL.linkedin} target="_blank" rel="noopener noreferrer" aria-label="1Pay on LinkedIn">
              <img src="/icons/linkedin.svg" alt="" width="46" height="46" />
            </a>
            <a href={EXTERNAL.x} target="_blank" rel="noopener noreferrer" aria-label="1Pay on X">
              <img src="/icons/x.svg" alt="" width="46" height="46" />
            </a>
          </div>
          <a href={EXTERNAL.pciSeal} target="_blank" rel="noopener noreferrer" aria-label="PCI DSS certified">
            <img className="footer__pci" src="/images/pci-dss.png" alt="PCI DSS Certified by Panacea InfoSec" width="149" height="65" />
          </a>
        </div>
      </div>
      <div className="footer__bottom">
        <span className="line" />
        <p>©Copyright 2020-2026. All Rights Reserved. 1Pay Mobileware Pvt. Ltd.</p>
        <span className="line" />
      </div>
    </footer>
  );
}
