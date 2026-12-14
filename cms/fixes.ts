import type { Payload } from 'payload'
import { createHash } from 'node:crypto'

/**
 * One-off corrections to content already saved in the database, applied on every build
 * (idempotent). The repository's own files are corrected directly; this catches copies of
 * the old values that were imported or saved in the dashboard before the correction.
 *
 * 28 Sep 2026: new phone number, Tuesday open until 6pm, and the Footscray Dental Studio
 * Google Maps listing in place of the old Ezy Dental Group one.
 * 7 Oct 2026: every booking button inside dashboard-edited text opens the CareStack online
 * booking in a new tab (the generators do the same for the buttons they write).
 * 26 Oct 2026: homepage "Why us" text, the two paragraphs swapped so the one ending
 * "equipped with:" sits next to the equipment list. Only when both are present, unedited,
 * in the old order.
 * 28 Oct 2026: updated CareStack booking link (the old "&In=1#/home" link becomes "&ln=1").
 * 1 Dec 2026: Dr Duy Doan added to the end of the Meet the Team list. Runs once (recorded in
 * _fixes), so if he is later removed or edited in the dashboard, that change stays.
 * 1 Dec 2026 (v3.4.0): each practitioner gets a link to their own profile page
 * (/dentists/dr-<name>/), matched by name. Runs once, like the line above.
 * 1 Dec 2026 (v3.4.0): Dr Adeela, Dr Zainab and Dr Nikhat get the bios and names from their new
 * Footscray content docs. Runs once; a bio or name already changed in the dashboard is kept.
 * 1 Dec 2026 (v3.4.1): "Dr Nikhat Hashmi Syeda" becomes "Dr Nikhat Syeda" wherever it is saved.
 * 14 Dec 2026: the new Clear Aligners page gets its card on the Cosmetic Dentistry page, appended
 * after the four existing cards. Runs once (recorded in _fixes). A card's link comes from the
 * page's card template at the same position, so the card is only added while the saved list
 * still holds exactly the four original cards; otherwise nothing changes and a note is logged.
 */
export const BOOKING_URL = 'https://onlineappointment.carestack.au/?dn=asmiles&ln=1'
export const BOOKING_ATTRS = `href="${BOOKING_URL}" target="_blank" rel="noopener noreferrer"`
const OLD_BOOKING_URL = 'https://onlineappointment.carestack.au/?dn=asmiles&In=1#/home'
const REPLACE: [string, string][] = [
  ['Dr Nikhat Hashmi Syeda', 'Dr Nikhat Syeda'],   // 1 Dec 2026: name as the practice wants it
  ['AHPRA registered dentist (general registration).', 'AHPRA registered dentist (general registration), DEN0002924124.'],
  [OLD_BOOKING_URL, BOOKING_URL],
  [OLD_BOOKING_URL.replace('&', '&amp;'), BOOKING_URL.replace('&', '&amp;')],
  ['(03) 9000 0792', '(03) 7044 7722'],
  ['03 9000 0792', '03 7044 7722'],
  ['tel:+61390000792', 'tel:+61370447722'],
  ['+61390000792', '+61370447722'],
  ['https://www.google.com/maps/place/Ezy+Dental+Group+-+Dentist+Footscray/data=!4m2!3m1!1s0x0:0xc3d2cca966430256',
   'https://www.google.com/maps/place/Footscray+Dental+Studio/@-37.7993294,144.8944961,854m/data=!3m2!1e3!4b1!4m6!3m5!1s0x6ad65de4a43b38a1:0x4f4153651d19ea89!8m2!3d-37.7993294!4d144.8944961!16s%2Fg%2F11nw1dhhcj'],
]
const OLD_HOURS = [['Monday–Friday', '9:00am–5:00pm'], ['Saturday', '9:00am–3:00pm'], ['Sunday', 'By appointment only']]
const NEW_HOURS = [
  { days: 'Monday', time: '9:00am–5:00pm' }, { days: 'Tuesday', time: '9:00am–6:00pm' },
  { days: 'Wednesday–Friday', time: '9:00am–5:00pm' }, { days: 'Saturday', time: '9:00am–3:00pm' },
  { days: 'Sunday', time: 'By appointment only' },
]

// Only buttons (class="btn ...") whose href was the booking page; plain text links are left alone.
// Runs on JSON text, so the quote may be a plain " or an escaped \" (captured as $1).
const BOOKING_BTN = /<a class=(\\?")btn([^"\\]*)\1 href=\1(?:\/patient-info\/|(?:\.\.\/)+patient-info\/index\.html|#book)\1(?! target=)/g
const replaceAll = (s: string) => REPLACE.reduce((acc, [a, b]) => acc.split(a).join(b), s)
  .replace(BOOKING_BTN, (_m, q, cls) => `<a class=${q}btn${cls}${q} href=${q}${BOOKING_URL}${q} target=${q}_blank${q} rel=${q}noopener noreferrer${q}`)
const WHY_OLD_ORDER = /<p>(Our team brings more than 20 years[^<]*equipped with:)<\/p>(\s*)<p>(We take the time to listen[^<]*)<\/p>/
const swapWhy = (html: string) => html.replace(WHY_OLD_ORDER, (_m, intro, gap, close) => `<p>${close}</p>${gap}<p>${intro}</p>`)
const FIX_ADD_DUY = 'add-dr-duy-doan-2026-12-01'
const DR_DUY = { name: 'Dr Duy Doan', role: 'Dentist', photo: '/assets/img/team-duy.webp',
  bio: "<p>Dr Duy Doan is a general dentist at Footscray Dental Studio in Footscray. He graduated from the University of Sydney in 2024 with a Doctor of Dental Medicine (DMD) and has been working as a dentist ever since. He has a particular interest in periodontal (gum) care and dental implants, and enjoys the variety of treatments he can provide as a general dentist.</p><p>Dr Duy's approach to patient care is built on the belief that everyone has to start somewhere. Whether you have been neglecting your dental care or have been looking after your oral health very well, nobody should feel ashamed of information they lack or of the efforts they have made to improve their own health.</p><p>He chose dentistry because he was passionate about biology and physiology during his studies and wanted to work in a hands-on field where he could put those interests to use and keep learning.</p><p>On his days off, Dr Duy enjoys going to the movies and making memories with close friends and loved ones.</p><p><strong>Qualifications:</strong> Doctor of Dental Medicine (DMD), University of Sydney, 2024. AHPRA registered dentist (general registration), DEN0002924124.</p>" }
const addDuyOnce = (v: any) => {
  if (!v || !Array.isArray(v.team)) return
  const done: string[] = Array.isArray(v._fixes) ? v._fixes : []
  if (done.includes(FIX_ADD_DUY)) return
  if (!v.team.some((t: any) => /\bduy\b/i.test(String(t?.name || '')))) v.team.push({ ...DR_DUY })
  v._fixes = [...done, FIX_ADD_DUY]
}
const FIX_PROFILE_LINKS = 'team-profile-links-2026-12-01'
const PROFILE_LINKS: [RegExp, string][] = [
  [/adeela/i, '/dentists/dr-adeela/'], [/zainab/i, '/dentists/dr-zainab/'],
  [/nikhat/i, '/dentists/dr-nikhat/'], [/\bduy\b/i, '/dentists/dr-duy/'],
]
const addProfileLinksOnce = (v: any) => {
  if (!v || !Array.isArray(v.team)) return
  const done: string[] = Array.isArray(v._fixes) ? v._fixes : []
  if (done.includes(FIX_PROFILE_LINKS)) return
  for (const t of v.team) {
    if (!t || t.profile) continue
    const hit = PROFILE_LINKS.find(([re]) => re.test(String(t.name || '')))
    if (hit) t.profile = hit[1]
  }
  v._fixes = [...done, FIX_PROFILE_LINKS]
}
const FIX_NEW_BIOS = 'team-new-bios-2026-12-01'
const NEW_BIOS: { oldName: string; oldBioSha1: string; name: string; bio: string }[] = [
  { oldName: "Dr Adeela Younis", oldBioSha1: '179499d50dbb3404428177629160df81a0145726', name: "Dr Adeela Younis",
    bio: "<p>Dr Adeela Younis is a general and cosmetic dentist who also sees patients at Footscray Dental Studio in Footscray, bringing more than 19 years of experience in general dentistry. She graduated with a Bachelor of Dental Surgery (BDS) in 2007 and later gained her Australian Dental Council (ADC) certification, and has continued to build her skills through ongoing study and years of hands-on practice.</p><p>Dr Adeela's approach is calm, gentle and personalised. She wants every patient to feel comfortable, listened to and well informed, whether they are attending for a routine check-up, an urgent toothache or a larger treatment plan. She has worked alongside dental professionals in both Australia and overseas, and keeps up to date with current developments so that the options she discusses reflect contemporary, evidence-informed practice.</p><p>As a mother, Dr Adeela understands how daunting a dental visit can feel for children, and children's dentistry is one of her areas of interest. She takes her time with younger patients, helping them feel at ease and build positive experiences from an early age.</p><p>She speaks English, Urdu, Hindi and Punjabi, which helps her talk with patients and families from many backgrounds in the language they are most comfortable with.</p><p>For Dr Adeela, good dentistry is about relationships as much as treatment. She enjoys caring for individuals and families over the long term, and welcomes new patients at Footscray Dental Studio.</p>" },
  { oldName: "Dr. Zainab Zahid", oldBioSha1: 'aa8a5dbc64ba098c63be6e3c1807f838436817a8', name: "Dr Zainab Zahid",
    bio: "<p>Dr Zainab Zahid is a general dentist who also treats patients at Footscray Dental Studio in Footscray. She holds a Bachelor of Dental Surgery (BDS) from Pakistan and is certified by the Australian Dental Council (ADC), and has more than two years of clinical experience in general dentistry.</p><p>Dr Zainab's interests include preventive care, restorative dentistry, children's dentistry and tooth extractions. She believes good dental care starts with clear communication, so she takes time to explain what she finds and what your options are, and aims to keep every visit gentle and comfortable.</p><p>She keeps learning through continuing education, including both online and hands-on courses, so that her general dentistry skills keep developing.</p><p>Away from the practice, Dr Zainab loves to travel, enjoys discovering different cultures through their food, and likes spending time with family and friends.</p>" },
  { oldName: "Dr. Nikhat H. Syeda", oldBioSha1: '2149870758f72c94940629ff20064c5961ae7b2c', name: "Dr Nikhat Syeda",
    bio: "<p>Dr Nikhat Syeda is a general dentist who also treats patients at Footscray Dental Studio in Footscray. She completed her Bachelor of Dental Surgery (BDS) in India and is certified by the Australian Dental Council (ADC) in Melbourne, which means she has met the standards required to register and practise dentistry in Australia.</p><p>Dr Nikhat's interests are restorative, rehabilitative and aesthetic dentistry. She aims to give every patient careful, comfortable treatment, and she is continuing her professional development by undertaking a Postgraduate Diploma in Advanced Restorative and Aesthetic Dentistry, which is currently in progress.</p>" },
]
const sha1 = (s: string) => createHash('sha1').update(s, 'utf8').digest('hex')
const newBiosOnce = (v: any) => {
  if (!v || !Array.isArray(v.team)) return
  const done: string[] = Array.isArray(v._fixes) ? v._fixes : []
  if (done.includes(FIX_NEW_BIOS)) return
  for (const t of v.team) {
    const n = NEW_BIOS.find(x => x.oldName === t?.name || x.oldBioSha1 === sha1(String(t?.bio || '')))
    if (!n) continue
    if (t.name === n.oldName) t.name = n.name
    if (sha1(String(t.bio || '')) === n.oldBioSha1) t.bio = n.bio
  }
  v._fixes = [...done, FIX_NEW_BIOS]
}
const FIX_CLEAR_ALIGNERS_CARD = 'cosmetic-card-clear-aligners-2026-12-14'
const CLEAR_ALIGNERS_CARD = {
  text: 'Clear aligners are custom-made, removable trays that gradually move teeth into a straighter position. If you are considering clear aligners in Footscray, our team offers Invisalign®, Spark and Angel Aligner, with treatment planned around your teeth and goals.',
  title: 'Clear Aligners',
}
const notes: string[] = []
const addClearAlignersCardOnce = (v: any) => {
  const cards = v?.pages?.cosmetic?.cards
  if (!Array.isArray(cards)) return
  const done: string[] = Array.isArray(v._fixes) ? v._fixes : []
  if (done.includes(FIX_CLEAR_ALIGNERS_CARD)) return
  if (!cards.some((c: any) => /^\s*clear aligners\s*$/i.test(String(c?.title || '')))) {
    if (cards.length !== 4) {
      notes.push(`Clear Aligners card not added: the Cosmetic page has ${cards.length} saved cards, not the original 4. Add it in the dashboard as the last card.`)
      return
    }
    cards.push({ ...CLEAR_ALIGNERS_CARD })
  }
  v._fixes = [...done, FIX_CLEAR_ALIGNERS_CARD]
}
const isOldHours = (rows: any) => Array.isArray(rows) && rows.length === OLD_HOURS.length
  && rows.every((r: any, i: number) => String(r?.days || '').trim() === OLD_HOURS[i][0] && String(r?.time || '').trim() === OLD_HOURS[i][1])

function fix(obj: any): { value: any; changed: boolean } {
  const before = JSON.stringify(obj)
  const value = JSON.parse(replaceAll(before))
  if (value && isOldHours(value.hours)) value.hours = NEW_HOURS.map(h => ({ ...h }))
  if (value?.home && typeof value.home.why_text === 'string') value.home.why_text = swapWhy(value.home.why_text)
  addDuyOnce(value)
  addProfileLinksOnce(value)
  newBiosOnce(value)
  addClearAlignersCardOnce(value)
  return { value, changed: JSON.stringify(value) !== before }
}

export async function applyContentFixes(payload: Payload, log: (m: string) => void = console.log) {
  const store: any = await payload.findGlobal({ slug: 'site-content' as any, depth: 0, overrideAccess: true })
  if (store?.data && typeof store.data === 'object' && Object.keys(store.data).length) {
    const r = fix(store.data)
    if (r.changed) {
      await payload.updateGlobal({ slug: 'site-content' as any, data: { data: r.value } as any, overrideAccess: true, depth: 0 })
      log('content fixes: updated the saved website content (phone, hours, map link, booking buttons and link, Why us order, Dr Duy on the team page, profile links, new team bios, Clear Aligners card)')
    }
  }
  for (const n of notes.splice(0)) log('content fixes: ' + n)
  const settings: any = await payload.findGlobal({ slug: 'site-settings' as any, depth: 0, overrideAccess: true })
  if (settings) {
    const cur = { practice: settings.practice || {}, hours: (settings.hours || []).map((h: any) => ({ days: h.days, time: h.time })) }
    const r = fix(cur)
    if (r.changed) {
      await payload.updateGlobal({ slug: 'site-settings' as any, data: { practice: r.value.practice, hours: r.value.hours } as any, overrideAccess: true, depth: 0 })
      log('content fixes: updated site settings (phone, hours, map link)')
    }
  }
}
