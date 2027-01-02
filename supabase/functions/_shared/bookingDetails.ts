// What a client should expect for each service, shown in the "booking request received" email.
// Prices: owner rate card (memory asads-rate-card), aligned 2026-12-17 (all plus 13% HST). Radon is left unpriced:
// the website shows two different starting prices, so the price is confirmed on the call.
// Owner rule (2026-11-25): bookings are REQUESTS until ASADS confirms a date by phone or email.
// Owner rule (2026-11-25, later): never mention where ASADS is based or that visits are planned by area;
// clients expect a local inspector.

type Details = { title: string; price: string[]; expect: string[] };

// Owner 2027-01-02: invoice first, report released once payment is received; no same-day reports.
const LAB_PAYMENT = 'When your results are in, we email you the invoice. Payment is by Interac e-Transfer, and your report is sent as soon as payment is received.';
const REPORT_PAYMENT = 'After the inspection we email you the invoice. Payment is by Interac e-Transfer, and your photo report is sent as soon as payment is received.';

const HOME = (label: string): Details => ({
  title: label,
  price: ['$450 for homes up to 2,000 sq ft, plus $50 for each additional 500 sq ft.'],
  expect: [
    'The inspection usually takes 2 to 3 hours, depending on the size and age of the home.',
    'Please make sure we can reach the electrical panel, furnace, water heater, attic hatch and all rooms.',
    'You are welcome to attend, especially for the last 30 minutes, when we walk you through the findings.',
    REPORT_PAYMENT,
  ],
});

const TABLE: Record<string, Details> = {
  'pre-purchase': HOME('Pre-Purchase Home Inspection'),
  'pre-listing': HOME('Pre-Listing Inspection'),
  'condo': {
    title: 'Condo Inspection',
    price: ['$399.'],
    expect: [
      'Please arrange access to the unit, and to the locker and parking spot if they are included.',
      REPORT_PAYMENT,
    ],
  },
  'new-construction': {
    title: 'New Construction / PDI Inspection',
    price: [
      '$499 for a new home of about 2,000 sq ft, thermal imaging included. Larger homes are quoted by size, and condos are priced separately.',
      'All three Tarion inspections (PDI, 30-day and year-end) as a package: $1,199.',
    ],
    expect: [
      'Please confirm the builder\'s PDI date and time with us as early as possible, since PDI slots are set by the builder.',
      'We check the home against Tarion standards and help you list deficiencies before you sign.',
      REPORT_PAYMENT,
    ],
  },
  'forensic': {
    title: 'Forensic / Renovation Inspection',
    price: ['$649.'],
    expect: [
      'Please tell us about the problem or the renovation work before the visit, and have any drawings, permits or contractor quotes ready.',
      REPORT_PAYMENT,
    ],
  },
  'mold': {
    title: 'Mould Inspection',
    price: [
      'Mould inspection: $450, including thermal imaging, moisture mapping and a written report.',
      'If air sampling is added, it is $350 for the sampling service plus $150 per air sample. We always take at least one outdoor and one indoor sample. The inspector decides the number of indoor samples on site, based on the size, layout and problem.',
    ],
    expect: [
      'Please do not clean, paint over or disturb the affected areas before the visit.',
      'Keep windows closed and avoid running air purifiers for 12 hours before air sampling, if possible.',
      'Laboratory results usually take about one week. ' + LAB_PAYMENT,
    ],
  },
  'air-quality': {
    title: 'Air Quality Testing',
    price: [
      '$350 for the visit plus $150 per air sample.',
      'We always take at least one outdoor and one indoor sample (minimum $650). The inspector decides the number of indoor samples on site, based on the size, layout and problem.',
    ],
    expect: [
      'Keep windows and doors closed as much as possible, and do not run air purifiers, for 12 hours before the visit.',
      'Please do not clean or disturb any areas of concern before the visit.',
      'Laboratory results usually take about one week. ' + LAB_PAYMENT,
    ],
  },
  'asbestos': {
    title: 'Asbestos Testing',
    price: ['$350 for the visit plus $110 for each sample analysed by the laboratory.'],
    expect: [
      'Please do not touch, cut or remove any suspect material before the visit. Our inspector takes the samples safely.',
      'Make a list of the materials you are concerned about (for example ceiling texture, floor tiles, pipe wrap, vermiculite insulation). The inspector will advise how many samples are needed.',
      'Laboratory results usually take about one week. ' + LAB_PAYMENT,
    ],
  },
  'lead': {
    title: 'Lead Paint Testing',
    price: ['$350 for the visit plus $150 per paint chip or dust-wipe sample analysed by the laboratory.'],
    expect: [
      'Please do not sand, scrape or disturb painted surfaces before the visit.',
      'Laboratory results usually take about one week. ' + LAB_PAYMENT,
    ],
  },
  'water': {
    title: 'Well Water / Water Testing',
    price: ['$299 for the visit plus $220 per water sample analysed by the laboratory.'],
    expect: [
      'Please do not use water treatment or chlorinate the well for at least 48 hours before sampling.',
      'Laboratory results usually take a few days to one week. ' + LAB_PAYMENT,
    ],
  },
  'radon': {
    title: 'Radon Testing',
    price: ['We will confirm the price with you when we call to schedule.'],
    expect: [
      'Radon testing needs two visits: one to set up the test device and one to collect it.',
      'Keep windows and doors closed as much as possible while the test is running.',
    ],
  },
  'dss': {
    title: 'Designated Substance Survey',
    price: ['$350 for the visit plus $110 per asbestos sample and $150 per lead paint chip analysed by the laboratory. Asbestos needs at least 3 samples per material (O. Reg. 278/05).'],
    expect: [
      'Please tell us which areas will be renovated or demolished, and make sure we can reach them.',
      'Laboratory results usually take about one week. ' + LAB_PAYMENT,
    ],
  },
  'thermal': {
    title: 'Thermal Imaging',
    price: ['$150 when added to an inspection, or $350 on its own.'],
    expect: ['Thermal imaging works best when there is a temperature difference between inside and outside, so we may suggest a time of day.'],
  },
  'commercial': {
    title: 'Commercial Inspection',
    price: ['From $749. Commercial inspections are quoted per building, based on size, number of units and use.'],
    expect: ['Please have the building size, number of units and any drawings or past reports ready when we call.'],
  },
};

export function serviceKey(service: string): string | null {
  const s = (service || '').toLowerCase();
  if (s.includes('designated substance') || /dss/.test(s)) return 'dss';
  if (s.includes('asbestos')) return 'asbestos';
  if (s.includes('air quality')) return 'air-quality';
  if (s.includes('mold') || s.includes('mould')) return 'mold';
  if (s.includes('radon')) return 'radon';
  if (s.includes('lead')) return 'lead';
  if (s.includes('water')) return 'water';
  if (s.includes('thermal')) return 'thermal';
  if (s.includes('commercial')) return 'commercial';
  if (s.includes('condo')) return 'condo';
  if (s.includes('new construction') || s.includes('pdi') || s.includes('pre-delivery')) return 'new-construction';
  if (s.includes('forensic') || s.includes('renovation')) return 'forensic';
  if (s.includes('pre-listing')) return 'pre-listing';
  if (s.includes('pre-purchase') || s.includes('home inspection')) return 'pre-purchase';
  return null;
}

/** What to bring on site, per service (owner 2026-12-17: calendar events must show the full scope). */
const BRING: Record<string, string> = {
  'pre-purchase': 'thermal camera, moisture meter, ladder, outlet tester, gas detector, flashlight',
  'pre-listing': 'thermal camera, moisture meter, ladder, outlet tester, gas detector, flashlight',
  'condo': 'thermal camera, moisture meter, outlet tester, flashlight',
  'new-construction': 'thermal camera, moisture meter, outlet/GFCI tester, laser measure, flashlight, sticky dots',
  'forensic': 'thermal camera, moisture meter, ladder, flashlight, camera',
  'mold': 'thermal camera, moisture meter, Air-O-Cell pump + cassettes (if air sampling), chain of custody',
  'air-quality': 'Air-O-Cell pump + calibrator, cassettes (+1 spare), chain of custody, camera',
  'asbestos': 'asbestos sampling kit (bags, labels, spray bottle, wipes), respirator/PPE, chain of custody, camera',
  'dss': 'asbestos sampling kit, lead paint chip kit, respirator/PPE, chain of custody, ladder, camera',
  'lead': 'lead paint chip / dust-wipe kit, PPE, chain of custody, camera',
  'water': 'sterile water bottles (Caduceon), cooler + ice packs, chain of custody',
  'thermal': 'thermal camera, moisture meter',
  'commercial': 'thermal camera, moisture meter, ladder, outlet tester, flashlight',
};

/** Plain-text scope block for the owner's calendar event: price, on-site notes and what to bring. */
export function bookingScopeText(service: string): string {
  const key = serviceKey(service);
  const d = key ? TABLE[key] : null;
  if (!d || !key) return 'SCOPE: service not recognised. Check the booking and call the client.';
  return [
    `SCOPE: ${d.title}`,
    'PRICE (plus HST):', ...d.price.map((x) => '• ' + x),
    'ON-SITE NOTES (explain in person, not in the email):', ...d.expect.map((x) => '• ' + x),
    `BRING: ${BRING[key] ?? 'standard kit'}`,
  ].join('\n');
}

const esc = (v: unknown) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const list = (items: string[]) => '<ul style="margin:6px 0 16px;padding-left:20px">' + items.map((i) => `<li style="margin:4px 0">${esc(i)}</li>`).join('') + '</ul>';

/**
 * HTML block: booking notice, then price and what to expect.
 * Owner rule (2026-12-17, replaces the 2026-11-25 "not confirmed yet" flow): the booking is
 * confirmed for the requested date. We only call if we cannot make that date, to arrange the
 * nearest available one. No call = confirmed.
 */
/** "2026-12-22" -> "Tuesday, December 22, 2026"; anything else is returned as given. */
export function prettyDate(date: string | null | undefined): string {
  const v = String(date ?? '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
  const d = new Date(v + 'T12:00:00Z');
  return isNaN(d.getTime()) ? v : d.toLocaleDateString('en-CA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

export function bookingDetailsHtml(service: string, preferredDate?: string | null): string {
  // Owner 2027-01-02: professional and welcoming. The chosen day is reserved with an 8 AM - 5 PM arrival window; if we
  // cannot attend that day we email the client. Prices, sampling details and preparation notes are explained and
  // signed in person, not in this email (clients were cancelling after reading the old version).
  const hasDate = !!preferredDate && !/^(flexible|any|asap)?$/i.test(String(preferredDate).trim());
  const when = hasDate
    ? `<p style="margin:0 0 6px;font-weight:700;color:#1e3a8a">Reserved for ${esc(prettyDate(preferredDate))}, between 8:00 AM and 5:00 PM</p>
<p style="margin:0;color:#1e3a8a">Your appointment has been reserved for the day you selected. Your inspector will arrive within this window. In the unlikely event that we are unable to attend on this day, we will contact you by email to arrange a suitable alternative.</p>`
    : `<p style="margin:0 0 6px;font-weight:700;color:#1e3a8a">Scheduling your appointment</p>
<p style="margin:0;color:#1e3a8a">As no date was selected, we will contact you by email to arrange a day that suits you. Appointments take place between 8:00 AM and 5:00 PM.</p>`;
  return `<div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:8px;padding:14px 16px;margin:16px 0">
${when}
</div>
<p style="margin:16px 0 8px">At the start of your appointment, your inspector will review the scope of the service and the service agreement with you and answer any questions you may have. All inspections are carried out by an InterNACHI Certified Professional Inspector (CPI&reg;).</p>
<p style="margin:0 0 8px">Should you need to make any changes, please reply to this email or contact us at <a href="tel:+16478019311">(647) 801-9311</a>.</p>`;
}
