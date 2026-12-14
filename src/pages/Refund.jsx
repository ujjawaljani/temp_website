import LegalPage from './LegalPage.jsx';
import html from '../content/refund.html?raw';

export default function Refund() {
  return <LegalPage title="Refund Policy" html={html} tight />;
}
