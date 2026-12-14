import LegalPage from './LegalPage.jsx';
import html from '../content/privacy.html?raw';

export default function Privacy() {
  return <LegalPage title="Privacy Policy" html={html} />;
}
