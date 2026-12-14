// Downloads the large raster/SVG images used by the site into public/images
// at build time. Files that already exist locally are left untouched, so
// local development with a populated public/images never hits the network.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images');
const CDN = 'https://framerusercontent.com/images/';

const manifest = {
  'hero-home.png': '5d9C5618REryfrIACgXyKHLLjE.png',
  'bank-indian.png': 'yp7Mf7x3GvT47L9aUhcfniHGPsM.png',
  'bank-hdfc.png': 'vFaPBehQz9culCs221uZLQMChro.png',
  'bank-central.png': 'ppf2wsxCGlOjW7vXcLZtUbDBpRY.png',
  'bank-saraswat.png': 'tWLiJoVqksahYQF7NESBoKrveQ.png',
  'product-pa.png': 'ZHVMyeyX8fuBPhRHtVkSoYF41rI.png',
  'product-netc.png': 'hzMnZvEu0Lwmkbzo41rizFJhX4c.png',
  'cta-bg.png': '4by2UPNKu0C0plbpRPUdRj4AOE.png',
  'pci-dss.png': 'iCdTsuYR4WXTAE7jTc8acz9bRA.png',
  'hero-about.png': 'CskPR5eeK5YPLwNcXXvja1cr1g.png',
  'hero-contact.png': 'zbKZEm6JngsIIZWngsSeYqkl9Q.png',
  'pa-hero.png': 'yVt8iAz0SGaIboU2TsfkRYgVSk.png',
  'pa-why.png': 'Rdtw512G4IP6eFwchnY4euGnzAQ.png',
  'pa-keycap.png': 'mieqaSwRgF19SeSafdafRO3JQ.png?scale-down-to=1024',
  'pa-onboarding.png': 'O0JvwA2yFOKvspqM2iPiQGfiaLI.png',
  'pa-recon.png': 'SE3itZi16zZxJW29PDxNDFrDnA.png',
  'pa-modules.png': 'RL8jqRFnYR0LCDMEH8grZl5Cw0.png',
  'pa-links.png': 'pX1b7HEdH1hBmVNwmnllyqwTcfc.png',
  'netc-hero.svg': 'NrcPowfxNUtpTlJtKH4tLsrI8gA.svg',
  'netc-core.png': 'urCSpQipR4HxoJNb0JIW6dIZ6M.png',
  'netc-powering.png': 'JLCB0gwNBl4RQbDMbO8uUHqXU.png',
  'netc-cta.png': 'M5VGVS5kONk4ukM7QrD9Z1mSqI.png',
};

mkdirSync(root, { recursive: true });
let failed = 0;
await Promise.all(Object.entries(manifest).map(async ([name, remote]) => {
  const dest = join(root, name);
  if (existsSync(dest)) return;
  const res = await fetch(CDN + remote);
  if (!res.ok) { console.error(`✗ ${name}: HTTP ${res.status}`); failed++; return; }
  writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
  console.log(`✓ ${name}`);
}));
if (failed) process.exit(1);
