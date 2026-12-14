import LegalPage from './LegalPage.jsx';
import html from '../content/merchant-onboarding.html?raw';

// Annexure B is published as six table screenshots that follow the text.
const annexureB = [1, 2, 3, 4, 5, 6].map(n => `/images/annexure-b-${n}.png`);

export default function MerchantOnboarding() {
  return <LegalPage title="Merchant Onboarding Policy" html={html} images={annexureB} />;
}
