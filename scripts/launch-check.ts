/** Lists the facts that are still missing before the site goes live. */
import { site } from '../src/config/site.ts';

const missing = [
  !site.video && 'Presentation video (the section stays hidden until then)',
  !site.team && 'Team photo and two sentences (the section stays hidden until then)',
  !site.dentiloPrice && 'Dentilo price (visitors are asked to write on WhatsApp until then)',
  !site.legal.company && 'Legal: company name',
  !site.legal.registration && 'Legal: trade register number or status',
  !site.legal.address && 'Legal: address',
  !site.legal.email && 'Legal: e-mail',
].filter(Boolean);

if (missing.length) {
  console.log(`Still missing in src/config/site.ts:\n- ${missing.join('\n- ')}`);
  process.exit(1);
}
console.log('Everything is filled in.');
