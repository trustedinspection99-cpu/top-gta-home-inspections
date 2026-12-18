import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { bookingDetailsHtml, prettyDate } from '../_shared/bookingDetails.ts';
import { addBookingToCalendar } from '../_shared/googleCalendar.ts';

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);
const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY') ?? '';
const FORMSPREE_URL = 'https://formspree.io/f/mnjnzzoz';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, content-type, x-client-info, apikey',
};

// btoa() only accepts Latin-1 and threw on curly apostrophes, dashes and emoji typed by
// clients (iPhone smart punctuation), which failed the whole booking. Encode as UTF-8 first.
function utf8Base64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

function parseScheduledAt(date: string, time: string): string | null {
  if (!date || date === 'Flexible') return null;
  try {
    const d = new Date(date.replace(/(\d+)(st|nd|rd|th)/i, '$1'));
    if (isNaN(d.getTime())) return null;
    if (time && time !== 'Any time') {
      const [timePart, ampm] = time.split(' ');
      let [hours, minutes] = timePart.split(':').map(Number);
      if (ampm === 'PM' && hours !== 12) hours += 12;
      if (ampm === 'AM' && hours === 12) hours = 0;
      d.setHours(hours, minutes, 0, 0);
    }
    return d.toISOString();
  } catch {
    return null;
  }
}


// "Came from" line for the booking email (owner approved 2026-11-09). Sent by the booking forms; optional.
function esc(v: unknown): string {
  return String(v ?? '').slice(0, 200).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
}
function cameFromText(cf: any): string {
  if (!cf || typeof cf !== 'object') return '';
  const labels: Record<string, string> = {
    organic: 'Google or Bing search',
    direct: 'Typed the address, a bookmark or an app link',
    paid: 'Paid ad',
    social: 'Social media',
    referral: 'Link from another website',
  };
  const parts: string[] = [];
  const src = labels[cf.source] ?? (cf.source ? String(cf.source) : 'Unknown (visit started before tracking)');
  parts.push(src + (cf.referrer && cf.source !== 'organic' && cf.source !== 'direct' ? ' (' + cf.referrer + ')' : ''));
  if (cf.landing) parts.push('first page ' + cf.landing);
  if (cf.booked_on) parts.push('booked on ' + cf.booked_on + (cf.form ? ' (' + cf.form + ')' : ''));
  const utm = [cf.utm_source, cf.utm_medium, cf.utm_campaign, cf.utm_term].filter(Boolean).join(' / ');
  if (utm) parts.push('tags: ' + utm);
  return esc(parts.join(' → ')).replace(/\u2192/g, '&rarr;');
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });

  try {
    const body = await req.json();
    const { service, name, phone, email, city, address: rawAddress, preferred_date, preferred_time, property_type, notes: rawNotes } = body;
    // Unit / suite # (added 2026-12-18 after a condo PDI arrived with no unit and the client never replied).
    const unit = String(body.unit ?? '').trim().replace(/^(unit|suite|apt\.?|#)\s*/i, '');
    const address = unit ? `Unit ${unit}, ${rawAddress || ''}`.replace(/, $/, '') : rawAddress;
    const isCondo = /condo|apartment/i.test(`${service} ${property_type ?? ''}`);
    const unitMissing = isCondo && !unit;
    const notes = unitMissing ? `⚠ UNIT # MISSING: call the client for the unit number and meeting point. ${rawNotes ?? ''}`.trim() : rawNotes;
    const cameFrom = cameFromText(body.came_from);

    // Honeypot (2026-12-15): a hidden field people never see. Bots fill it; drop those silently.
    if (String(body._gotcha ?? body.website_url ?? '').trim()) {
      console.warn('save-booking honeypot hit, dropped:', String(name ?? '').slice(0, 40));
      return new Response(JSON.stringify({ success: true, jobId: null }), {
        headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    if (!name || !phone || !service) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), {
        status: 400, headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    const scheduled_at = parseScheduledAt(preferred_date ?? '', preferred_time ?? '');

    // Save to Supabase
    const { data: job, error: dbError } = await supabase.from('jobs').insert({
      homeowner_id: null,
      client_name: name,
      client_email: email || '',
      client_phone: phone || null,
      address: address || 'TBD',
      city: city || '',
      inspection_type: service,
      status: 'scheduled',
      scheduled_at,
    }).select('id').single();

    if (dbError) console.error('DB error:', dbError.message);

    // Work that must finish before we respond. Un-awaited fetches could be cut off when the function returned,
    // which is the likely reason a few booking emails never arrived (Konopaski Nov 25, D'Agostini + Wawryk Dec 1).
    const pending: Promise<unknown>[] = [];

    // Push notification to Haroon
    const { data: users } = await supabase
      .from('users').select('push_token').not('push_token', 'is', null);
    if (users?.length) {
      pending.push(fetch('https://exp.host/--/api/v2/push/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: users.map((u: any) => u.push_token),
          title: 'New Booking — ' + service,
          body: name + ' · ' + (city || 'Ontario') + ' · ' + (preferred_date || 'Flexible'),
          sound: 'default',
        }),
      }).catch(() => {}));
    }

    // Build .ics calendar invite for Haroon's email
    let icsAttachment: string | null = null;
    try { icsAttachment = scheduled_at ? (() => {
      const start = new Date(scheduled_at);
      const end = new Date(start.getTime() + 2.5 * 60 * 60 * 1000);
      const fmt = (d: Date) => d.toISOString().slice(0, 19).replace(/-/g, '').replace(/:/g, '') + 'Z';
      const uid = (job?.id ?? Date.now()) + '@asads.ca';
      const ics = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//ASADS Home Inspection//Calendar//EN',
        'CALSCALE:GREGORIAN',
        'METHOD:PUBLISH',
        'BEGIN:VEVENT',
        'UID:' + uid,
        'DTSTART:' + fmt(start),
        'DTEND:' + fmt(end),
        'SUMMARY:' + service + ' - ' + (address || city || 'TBD'),
        'LOCATION:' + (address || '') + ' ' + (city || ''),
        'DESCRIPTION:Client: ' + name + ' | Phone: ' + (phone || '') + ' | Email: ' + (email || ''),
        'END:VEVENT',
        'END:VCALENDAR',
      ].join('\r\n');
      return utf8Base64(ics);
    })() : null; } catch (e) { console.error('ICS error:', String(e)); icsAttachment = null; }

    // Email to Haroon: awaited, checked and retried once (2026-12-15)
    const ownerEmailBody = JSON.stringify({
        from: 'bookings@asads.ca',
        to: 'haroon4951@hotmail.com',
        subject: 'New Booking: ' + name + ' — ' + service,
        html: `<p><strong>New website booking:</strong></p><ul>
<li>Name: ${name}</li>
<li>Phone: ${phone || '—'}</li>
<li>Email: ${email || '—'}</li>
<li>Service: ${service}</li>
<li>Address: ${address || '—'}</li>
${unitMissing ? '<li><strong style="color:#b91c1c">⚠ UNIT # MISSING: call the client for the unit number and meeting point</strong></li>' : ''}
<li>City: ${city || '—'}</li>
<li>Date: ${preferred_date || 'Flexible'}</li>
<li>Time: ${preferred_time || 'Any time'}</li>
<li>Property type: ${property_type || '—'}</li>
<li>Notes: ${notes || '—'}</li>
${cameFrom ? '<li><strong>Came from:</strong> ' + cameFrom + '</li>' : ''}
${job?.id ? '<li>Job ID: ' + job.id + '</li>' : ''}
</ul>`,
        ...(icsAttachment ? {
          attachments: [{ filename: 'inspection.ics', content: icsAttachment }],
        } : {}),
      });
    let ownerEmailOk = false;
    let ownerEmailError = '';
    for (let attempt = 1; attempt <= 2 && !ownerEmailOk; attempt++) {
      try {
        const r = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: { Authorization: 'Bearer ' + RESEND_API_KEY, 'Content-Type': 'application/json' },
          body: ownerEmailBody,
        });
        ownerEmailOk = r.ok;
        if (!r.ok) ownerEmailError = 'Resend ' + r.status + ': ' + (await r.text()).slice(0, 200);
      } catch (e) {
        ownerEmailError = String(e).slice(0, 200);
      }
      if (!ownerEmailOk && attempt === 1) await new Promise((res) => setTimeout(res, 1500));
    }
    if (!ownerEmailOk) console.error('save-booking: owner email FAILED after 2 tries:', ownerEmailError);

    // Confirmation to client
    if (email) {
      const firstName = name.split(' ')[0];
      pending.push(fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + RESEND_API_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: 'bookings@asads.ca',
          to: email,
          subject: (preferred_date && !/^(flexible|any|asap)$/i.test(String(preferred_date).trim()))
            ? 'Your booking is confirmed — ' + service + ', ' + prettyDate(preferred_date)
            : 'We received your booking request — ' + service,
          html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
<div style="background:#1d4ed8;padding:24px 32px;border-radius:12px 12px 0 0">
<p style="color:#fff;font-size:20px;font-weight:900;margin:0">ASADS Home Inspection</p>
</div>
<div style="background:#fff;padding:32px;border:1px solid #e2e8f0;border-top:0;border-radius:0 0 12px 12px">
<p>Hi ${firstName},</p>
<p>Thank you for booking with ASADS Home Inspection. Here are your booking details:</p>
<ul>
<li><strong>Service:</strong> ${service}</li>
<li><strong>Preferred date:</strong> ${preferred_date || 'Flexible'}</li>
<li><strong>Preferred time:</strong> ${preferred_time || 'Any time'}</li>
${address ? '<li><strong>Address:</strong> ' + address + '</li>' : ''}
</ul>
${bookingDetailsHtml(service, preferred_date)}
<p>For urgent bookings or questions, call <a href="tel:+16478019311">(647) 801-9311</a>.</p>
<p>— Haroon Choudhry<br>ASADS Home Inspection</p>
</div></div>`,
        }),
      }).catch(() => {}));
    }

    // Owner's Google Calendar: 'CALL TO CONFIRM' event (never blocks the booking)
    await addBookingToCalendar({ name, phone, email, service, city, address, preferred_date, preferred_time, notes, source: body.came_from?.booked_on || body.came_from?.form || 'website' });

    // Formspree backup (archive of every booking)
    pending.push(fetch(FORMSPREE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }).catch(() => {}));

    // If the booking email to Haroon failed, alert him another way (2026-12-15):
    // a phone push from the inspector app and a plain-text Formspree message flagged in the subject.
    if (!ownerEmailOk) {
      const summary = [name, phone, email || 'no email', service, [address, city].filter(Boolean).join(', ') || 'no address',
        (preferred_date || 'Flexible') + ' ' + (preferred_time || ''), notes ? 'Notes: ' + notes : ''].filter(Boolean).join(' | ');
      pending.push(fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          _subject: 'BOOKING EMAIL FAILED - call ' + name + ' (' + phone + ')',
          name, email: email || '', phone,
          message: 'The website booking email did not send. Booking details: ' + summary,
        }),
      }).catch(() => {}));
      if (users?.length) {
        pending.push(fetch('https://exp.host/--/api/v2/push/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            to: users.map((u: any) => u.push_token),
            title: 'Booking email FAILED - call ' + name,
            body: summary.slice(0, 180),
            sound: 'default',
          }),
        }).catch(() => {}));
      }
    }

    // Let every send finish before responding (never longer than ~8 s)
    await Promise.race([Promise.allSettled(pending), new Promise((res) => setTimeout(res, 8000))]);

    return new Response(JSON.stringify({ success: true, jobId: job?.id ?? null, emailed: ownerEmailOk }), {
      headers: { ...cors, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500, headers: { ...cors, 'Content-Type': 'application/json' },
    });
  }
});
