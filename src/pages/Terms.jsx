import LegalPage from './LegalPage.jsx';
import html from '../content/terms.html?raw';

export default function Terms() {
  return <LegalPage title="Terms and Conditions" html={html} />;
}
