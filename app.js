function rng(seed) { var a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hs(str) { var h = 2166136261; str = String(str); for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
var FSK = [['#f6d9c0', '#e3b894'], ['#ecc09a', '#d19f78'], ['#d49b6c', '#b87d52'], ['#a87049', '#8a5a38'], ['#7a4a2f', '#5e3622'], ['#f1cfae', '#dcb08a']];
var FHC = ['#2b1d14', '#5a3a22', '#a87b3a', '#161616', '#8a8a8a', '#b5451b'];
var FIR = ['#3b2a1a', '#2f5d8a', '#4f7a3a', '#5a5a5a'];
var FCL = ['#2f4a7a', '#7a2f2f', '#3a6b4a', '#454545', '#8a5a00', '#5b3f84'];
var FHF = { short: 'M30 38Q30 17 50 15Q70 17 70 38Q66 27 50 26Q34 27 30 38Z', long: 'M30 38Q30 17 50 15Q70 17 70 38Q66 27 50 26Q34 27 30 38Z', curly: 'M28 38Q22 12 50 10Q78 12 72 38Q66 22 50 22Q34 22 28 38Z', buzz: 'M32 34Q34 21 50 19Q66 21 68 34Q64 28 50 27Q36 28 32 34Z', bald: 'M50 18L50 18Z' };
var FHB = { long: 'M27 32Q24 70 31 84L69 84Q76 70 73 32Q70 12 50 12Q30 12 27 32Z' };
var FMO = { neutral: 'M44 58Q50 59.5 56 58', smile: 'M43 56.5Q50 63 57 56.5', open: 'M43.5 56Q50 67 56.5 56Q50 58.5 43.5 56Z', frown: 'M44 60Q50 55.5 56 60' };
function mkFace(seed, o) {
  var r = rng(seed); o = o || {}; var pick = function (a) { return a[Math.floor(r() * a.length)]; };
  var sk = pick(FSK), key = o.hairStyle || pick(['short', 'short', 'long', 'curly', 'buzz', 'bald']), hc = pick(FHC), iris = pick(FIR), cloth = pick(FCL), mouth = o.mouth || pick(['neutral', 'neutral', 'smile']);
  var cover = !!o.cover, s = o.s || 1, tilt = o.tilt || 0, turn = o.turn || 0, gaze = o.gaze || 0;
  return { bg: o.bg || '#ffffff', bgShO: o.bgShadow || 0, skin: sk[0], skinD: sk[1], hair: hc, hairF: FHF[key], hairB: FHB[key] || 'M0 0L0 0Z', hO: cover ? 0 : 1, hbO: key === 'long' && !cover ? 1 : 0, cloth: cloth,
    brow: key === 'bald' ? '#6b5646' : hc, eyeRy: o.closed ? 0.35 : o.squint ? 1.1 : 2.3, eyeO: o.closed ? 0 : 1, closedO: o.closed ? 1 : 0, iris: iris, irL: 42 + gaze, irR: 58 + gaze,
    mouthD: FMO[mouth], mouthFill: mouth === 'open' ? '#5a1f1f' : 'none', lip: '#8a4a4a', glO: o.glasses || o.sun ? 1 : 0, glFill: o.sun ? '#111' : 'rgba(200,230,255,.2)',
    hatO: o.hat ? 1 : 0, hatC: '#2b3a67', covO: cover ? 1 : 0, covC: '#46607a', ebO: o.earbuds ? 1 : 0, shO: o.shadow || 0,
    tf: 'translate(50 44) rotate(' + tilt + ') scale(' + s + ') translate(-50 -44)', ftf: 'translate(' + turn + ' 0)', gstyle: o.blur ? 'filter:blur(' + o.blur + 'px)' : '' };
}
function FC(o, key) { return (o.face && typeof o.face === 'object') ? o.face : mkFace(hs(key)); }

function F(i, k, v, w, o) { return Object.assign({ i: i, k: k, v: v, w: w || 6 }, o || {}); }
function SEC(t, kind) { return { sec: t, kind: kind || '' }; }
function cb(list, sel) { return list.map(function (x) { return (sel && sel.indexOf(x) >= 0 ? '☒ ' : '☐ ') + x; }).join('    '); }
var YN = ['Yes', 'No'];
function ds11(o) {
  o = Object.assign({ docs: 'U.S. Passport Book', size: 'Regular (standard)', last: 'Rivera', first: 'Alex', mid: 'James', dob: '02/14/1990', sex: 'M', pob: 'Denver, CO', ssn: '000-12-3456', anum: '', email: null,
    a1: '45 Maple Street, Apt 2', a2: '', city: 'Springfield', state: 'ST', zip: '00000', country: '', phone: '(555) 0142', on1: '', on2: '', photo: 'Taken last week', face: '🙂',
    idType: "Driver's License", idName: '', idIssue: '', idExp: '', idState: '', idNo: '', agSig: '', agDate: '', agId: '', fac: '', facId: '', accBy: '', sig: '', psig: '',
    p1f: 'Daniel Robert', p1l: null, p1dob: '05/02/1962', p1pob: 'Boulder, CO', p1sex: 'M', p1c: 'Yes', p2f: 'Carla Ann', p2l: 'Mendez', p2dob: '09/17/1964', p2pob: 'Pueblo, CO', p2sex: 'F', p2c: 'Yes',
    married: 'No', pphone: '', occ: 'Teacher', emp: 'Springfield High', ht: '5 ft 10 in', hair: 'Brown', eye: 'Brown', dep: 'none', ret: '', ctry: '', pstreet: 'Same as mailing', papt: '', pcity: '', pstate: '', pzip: '',
    en: null, ea: '45 Maple Street', ec: 'Springfield', es: 'ST', ez: '00000', ep: '(555) 0166', er: 'Sibling', prev: 'No', pname: '', pstat: '', pexp: '', page2: false }, o || {});
  if (o.email === null) o.email = o.first.toLowerCase() + '@example.com';
  if (o.p1l === null) o.p1l = o.last;
  if (o.en === null) o.en = 'Pat ' + o.last;
  var p1 = { t: 'DS-11 · Application for a U.S. Passport · Application Page 1 of 2', bar: '#24558f', paper: '#f0e2c4', secBg: '#8a6d3b', mono: true, comb: true, f: [
    SEC('U.S. Department of State · APPLICATION FOR A U.S. PASSPORT · Please print legibly using black ink only. If you make an error, complete a new form. Do not correct or white out.', 'note'),
    SEC('Select document(s) for which you are submitting fees'), F(0, 'Fees are for', cb(['U.S. Passport Book', 'U.S. Passport Card', 'Both'], o.docs) + '   |   ' + cb(['Regular (standard)', 'Large (non-standard)'], o.size), 12),
    SEC('Applicant information'), F(1, '1. Name · Last', o.last, 4), F(2, 'First', o.first, 4), F(3, 'Middle', o.mid, 4), F(4, '2. Date of birth (MM/DD/YYYY)', o.dob, 4), F(5, '3. Sex', o.sex, 2, { n: 1 }), F(6, '4. Place of birth (city & state, or city & country)', o.pob, 6),
    F(7, '5. Social Security number', o.ssn, 3, { n: 11 }), F(8, '6. USCIS Registration A-Number (if applicable)', o.anum, 3, { n: 10 }), F(9, '7. Email', o.email, 6, { n: 26 }),
    F(10, '8. Mailing address line 1', o.a1, 12), F(11, 'Address line 2 (if applicant is a child: In Care Of – parent)', o.a2, 12), F(12, 'City', o.city, 5), F(13, 'State', o.state, 2), F(14, 'Zip code', o.zip, 2, { n: 5 }), F(15, 'Country (if outside U.S.)', o.country, 3),
    F(16, '9. Primary contact phone number', o.phone, 4), F(17, 'List all other names you have used · A', o.on1, 4), F(18, 'B', o.on2, 4),
    SEC('STOP! CONTINUE TO PAGE 2 · DO NOT SIGN APPLICATION UNTIL REQUESTED TO DO SO BY AUTHORIZED AGENT', 'band'), SEC('Photo and identifying documents'), F(19, 'Color photo, 2 x 2 in, taken within the last 6 months', o.photo, 4, { e: FC(o, o.last + o.first), tall: true, rows: 3 }),
    F(20, 'Identifying document', cb(["Driver's License", 'State ID', 'Passport', 'Military', 'Other'], o.idType), 8), F(21, 'Name on ID', o.idName, 8), F(22, 'Issue date', o.idIssue, 4), F(23, 'Exp. date', o.idExp, 4), F(24, 'State of issuance', o.idState, 4), F(25, 'ID number', o.idNo, 8),
    SEC('Acceptance agent'), F(33, 'Accepted by', cb(['Acceptance Agent', '(Vice) Consul USA', 'Passport Staff Agent'], o.accBy), 12), F(26, 'Signature of person authorized to accept applications', o.agSig, 6), F(27, 'Date', o.agDate, 3), F(28, 'Agent ID number', o.agId, 3), F(29, 'Print facility name / location', o.fac, 6), F(30, 'Facility ID number', o.facId, 6),
    SEC('Oath and signatures'), F(31, "Applicant's legal signature (age 16 and older)", o.sig, 6), F(32, "Mother / Father / Parent / Guardian's signature (if identifying minor)", o.psig, 6)] };
  var p2 = { t: 'DS-11 · Application for a U.S. Passport · Application Page 2 of 2', bar: '#24558f', paper: '#f0e2c4', secBg: '#8a6d3b', mono: true, comb: true, f: [
    F(34, 'Name of applicant (Last, First, Middle)', o.last + ', ' + o.first + ' ' + o.mid, 8), F(35, 'Date of birth', o.dob, 4),
    SEC('10. Parental information · Mother / Father / Parent 1'), F(36, 'First & middle name (at parent\'s birth)', o.p1f, 6), F(37, 'Last name (at parent\'s birth)', o.p1l, 6), F(38, 'Date of birth', o.p1dob, 3), F(39, 'Place of birth', o.p1pob, 5), F(40, 'Sex', o.p1sex, 2), F(41, 'U.S. citizen?', o.p1c, 2),
    SEC('Mother / Father / Parent 2'), F(42, 'First & middle name (at parent\'s birth)', o.p2f, 6), F(43, 'Last name (at parent\'s birth)', o.p2l, 6), F(44, 'Date of birth', o.p2dob, 3), F(45, 'Place of birth', o.p2pob, 5), F(46, 'Sex', o.p2sex, 2), F(47, 'U.S. citizen?', o.p2c, 2),
    SEC('11–19 · Marital status, contact, description, travel'), F(48, '11. Have you ever been married?', o.married, 12), F(51, '12. Additional contact phone', o.pphone, 4), F(52, '13. Occupation (age 16+)', o.occ, 4), F(53, '14. Employer or school', o.emp, 4),
    F(54, '15. Height', o.ht, 3), F(55, '16. Hair color', o.hair, 3), F(56, '17. Eye color', o.eye, 3), F(57, '18. Travel plans · departure', o.dep, 3), F(58, 'Return date', o.ret, 3), F(59, 'Countries to be visited', o.ctry, 9),
    SEC('19–21 · Permanent address, emergency contact, previous passports'), F(60, '19. Permanent address · street', o.pstreet, 9), F(61, 'Apt/unit', o.papt, 3), F(62, 'City', o.pcity, 6), F(63, 'State', o.pstate, 3), F(64, 'Zip', o.pzip, 3),
    F(65, '20. Emergency contact · name', o.en, 4), F(66, 'Address', o.ea, 8), F(67, 'City', o.ec, 3), F(68, 'State', o.es, 2), F(69, 'Zip', o.ez, 3), F(70, 'Phone number', o.ep, 4), F(71, 'Relationship', o.er, 6),
    F(72, '21. Ever applied for or been issued a U.S. passport book or card?', cb(YN, o.prev), 6), F(73, 'Name printed on most recent book', o.pname, 6), F(74, 'Status of book', cb(['Submitting with application', 'Stolen', 'Lost', 'In my possession (if expired)'], o.pstat), 12),
    SEC('PLEASE DO NOT WRITE BELOW THIS LINE · FOR ISSUING OFFICE ONLY', 'band')] };
  return o.page2 ? [p1, p2] : [p1];
}
function ds5504(o) {
  o = Object.assign({ docs: 'U.S. Passport Book', last: 'Lopez', first: 'Maria', mid: 'Elena', dob: '04/30/1988', sex: 'F', pob: 'Austin, TX', ssn: '000-45-6789', email: 'maria@example.com', phone: '(555) 0188', a1: '27 Cedar Court', city: 'Springfield, ST 00000', on1: 'Lopez', on2: '',
    pname: 'Maria Elena Lopez', pbook: 'SAMPLE-1001', pbookDate: '03/15/2026', pcard: '', pcardDate: '', sig: 'Maria E Lopez', sigd: '12/07/2026', q20: 'Yes', q21: 'Maria Elena Lopez-Ruiz', q22: 'No', q23: 'No', photo: 'Taken last week', face: '🙂' }, o || {});
  return [{ t: 'DS-5504 · Correction, name change within 1 year, limited replacement', bar: '#7b4a8a', paper: '#e8d5ee', secBg: '#6b3f7a', mono: true, comb: true, f: [
    SEC('Page 1 · Applicant'), F(500, 'Select document(s) for which you are applying', cb(['U.S. Passport Book', 'U.S. Passport Card', 'Both'], o.docs), 12), F(501, '1. Name · Last', o.last, 4), F(502, 'First', o.first, 4), F(503, 'Middle', o.mid, 4),
    F(504, '2. Date of birth', o.dob, 4), F(505, '3. Sex', o.sex, 2), F(506, '4. Place of birth', o.pob, 6), F(507, '5. Social Security number', o.ssn, 4), F(508, '6. Email', o.email, 4), F(509, '7. Primary contact phone', o.phone, 4), F(510, '8. Mailing address', o.a1 + ', ' + o.city, 12), F(512, '9. Other names used · A / B', o.on1 + (o.on2 ? ' / ' + o.on2 : ''), 12),
    SEC('10. U.S. passport information'), F(524, 'Photo (2 x 2 in)', o.photo, 4, { e: FC(o, o.last + o.first), tall: true, rows: 3 }), F(513, 'Name as printed on most recent passport', o.pname, 8), F(514, 'Most recent book number', o.pbook, 8), F(515, 'Book issue date (MM/DD/YYYY)', o.pbookDate, 8),
    F(518, "Applicant's legal signature", o.sig, 8), F(519, 'Date', o.sigd, 4),
    SEC('Page 2 · Questions'), F(520, '20. Has your name changed by marriage or court order less than one year after your passport was issued?', cb(YN, o.q20), 12), F(521, '21. If yes, new name', o.q21, 12), F(522, '22. Was your identifying information printed incorrectly?', cb(YN, o.q22), 6), F(523, '23. Was your most recent book limited for two years or less?', cb(YN, o.q23), 6)] }];
}
function ds3053(o) {
  o = Object.assign({ child: 'ORTEGA, MIA ROSE', cdob: '03/09/2018', adult: 'ORTEGA, CARMEN LOPEZ', rel: 'Legal Parent', n1: 'Luis Antonio Ortega', n2: '', note: '', a1: '300 Elm Avenue, Springfield, ST 00000  ·  (555) 0172  ·  luis@example.com', a2: '',
    s1: 'Luis Antonio Ortega', d1: '10/05/2026', idType: "Driver's License", idLine: 'Luis Antonio Ortega · ID SAMPLE-D789 · ST · issued 06/01/2024, exp. 06/01/2032', nSig: 'J. Sample, Notary Public', nDate: '10/05/2026', nLoc: 'Springfield, ST', seal: '[Seal]', idCopy: 'Front and back attached' }, o || {});
  return [{ t: 'DS-3053 · Statement of Consent: U.S. Passport Issuance to a Child', bar: '#8a7a00', paper: '#faf1b4', secBg: '#7a6c00', hand: true, f: [
    SEC('Section 1 · Child applying for a passport'), F(600, "a. Child's name (LAST, FIRST MIDDLE)", o.child, 8), F(601, "b. Child's birthdate (MM-DD-YYYY)", o.cdob, 4),
    SEC('Section 2 · Adult applying in person with the child'), F(602, "a. Applying adult's name", o.adult, 8), F(603, "b. Relationship to child", cb(['Legal Parent', 'Legal Guardian', 'Third Party'], o.rel), 4),
    SEC('Section 3 · Statement of consent'), F(604, 'I/We 1)', o.n1, 6), F(605, 'and 2)', o.n2, 6), F(606, 'Unless otherwise stated here', o.note || '(none, book and card)', 12), F(607, '1) Non-applying parent address and contact', o.a1, 6), F(608, '2) Non-applying parent address and contact', o.a2, 6),
    SEC('Section 4 · Oath / affirmation (signed only in front of the officer or notary)'), F(609, '1) Non-applying parent signature', o.s1, 6), F(610, 'Date', o.d1, 6), F(611, '1) Identifying document', cb(["Driver's License", 'Passport', 'Military', 'Other'], o.idType), 12), F(612, 'Name · ID number · place of issue · issue and expiration dates', o.idLine, 12),
    SEC('Passport authorizing officer or notary'), F(613, 'Officer or notary signature', o.nSig, 6), F(614, 'Date', o.nDate, 3), F(615, 'Location', o.nLoc, 3), F(616, 'Seal', o.seal, 4), F(617, 'Photocopy of front and back of the ID attached', o.idCopy, 8)] }];
}
function ds5525(o) {
  o = Object.assign({ child: 'GREY, NOAH ETHAN', cdob: '07/21/2016', parent: 'GREY, RACHEL ANN', np: 'GREY, MARCUS PAUL', npdob: '11/03/1983', npother: 'None', npc: 'Phone (555) 0190 · email unknown', npa: 'Last known: 14 Pine Road, Sampletown, ST',
    q5: 'No', q6: 'No', q7: 'Spring 2023, by phone. He said he would stop by and never did.', q8: 'Mail: 3 times, 2024, no reply  |  Phone: 8 times, 2025, number disconnected  |  Email: 2 times, 2025, no reply  |  Social media: 1 time, 2025, no reply',
    q9: 'I have tried to contact Mr. Grey through mail, phone and email since 2023. His number is disconnected and letters are not answered. I cannot obtain his notarized consent.', sig: 'Rachel A Grey', sigd: '12/07/2026' }, o || {});
  return [{ t: 'DS-5525 · Statement of Exigent / Special Family Circumstances', bar: '#00798a', paper: '#cdf3f6', secBg: '#00677a', hand: true, f: [
    F(700, "1. Child's name (Last, First, Middle)", o.child, 8), F(701, "2. Child's date of birth", o.cdob, 4), F(702, "3. Applying parent / legal guardian's name", o.parent, 12),
    SEC("4. Non-applying parent / legal guardian's information"), F(703, 'a) Name', o.np, 8), F(704, 'b) Date of birth', o.npdob, 4), F(705, 'c) Other names used', o.npother, 12), F(706, 'd) Contact information', o.npc, 6), F(707, 'e) Address', o.npa, 6),
    F(708, '5. Has any court ever issued an order that references custody or travel of the child?', cb(YN, o.q5), 6), F(709, '6. Is the non-applying parent currently incarcerated?', cb(YN, o.q6), 6),
    F(710, '7. When and how was the last time you communicated with the non-applying parent?', o.q7, 12), F(711, '8. Describe your attempts to contact the non-applying parent', o.q8, 12), F(712, '9. In detail, explain how you have attempted to obtain consent and why you have not been able to', o.q9, 12),
    F(713, '10. Oath · signature of parent / legal guardian', o.sig, 8), F(714, 'Date', o.sigd, 4)] }];
}
function ds64(o) {
  o = Object.assign({ book: 'Lost', card: '', withApp: 'Yes', last: 'Porter', first: 'Sam', mid: 'Reed', changed: 'No', dob: '11/09/1979', pob: 'Portland, OR', ssn: '000-78-9012', addr: '71 Birch Lane, Springfield, ST 00000', phone: '(555) 0134', alt: '', email: 'sam@example.com',
    how: 'The passport was in my backpack. The backpack was left on a train and was not found.', where: 'Regional train, Springfield to Sampletown, ST', datelost: '10/22/2026', police: 'Yes', bnum: 'Unknown · issued 08/2021', other: 'No', sig: 'Sam R Porter', sigd: '12/07/2026' }, o || {});
  return [{ t: 'DS-64 · Statement Regarding a Valid Lost or Stolen U.S. Passport Book and/or Card', bar: '#6a4c93', paper: '#e3d8f0', secBg: '#5b3f84', hand: true, f: [
    F(800, 'Valid U.S. Passport Book / Card', 'Book: ' + cb(['Lost', 'Stolen'], o.book) + '   |   Card: ' + cb(['Lost', 'Stolen'], o.card), 12), F(801, 'Submitting in connection with an application for a new passport?', cb(YN, o.withApp), 12),
    SEC('1. Identifying information of passport holder'), F(802, 'Last name', o.last, 4), F(803, 'First name', o.first, 4), F(804, 'Middle name', o.mid, 4), F(805, 'Has your name changed since the passport was issued?', o.changed, 12), F(806, 'Date of birth', o.dob, 4), F(807, 'Place of birth', o.pob, 4), F(808, 'Social Security number', o.ssn, 4),
    F(809, 'Current address', o.addr, 12), F(810, 'Telephone', o.phone, 4), F(811, 'Alternate telephone', o.alt, 4), F(812, 'Email', o.email, 4),
    SEC('2. Valid lost or stolen passport book / card information'), F(813, 'Explain in detail how the passport was lost or stolen', o.how, 12), F(814, 'Where did the loss or theft occur?', o.where, 12), F(815, 'On what date was it lost or stolen?', o.datelost, 6), F(816, 'Did you file a police report?', cb(YN, o.police), 6),
    F(817, 'Book number and issue date, if known', o.bnum, 12), F(818, 'Any other valid passport lost or stolen?', cb(YN, o.other), 12),
    SEC('3. You must sign and date'), F(819, "Applicant's legal signature (age 16 or older)", o.sig, 8), F(820, 'Date', o.sigd, 4)] }];
}

function ds82(o) {
  o = Object.assign({ last: 'Ortega', first: 'Sam', mid: 'Luis', dob: '12 Aug 1990', sex: 'M', pob: 'Tucson, Arizona', ssn: 'XXX-XX-0000', phone: '(555) 0100', email: 'sample@example.com', addr: '9 Sample Road, Springfield, ST 00000',
    pno: 'SAMPLE-0002', pdate: '14 Jun 2018', nchg: 'No', photo: 'Taken last week', face: '😀', sig: 'Sam L Ortega', sigd: '07 Dec 2026' }, o || {});
  return { t: 'DS-82 · Passport Renewal Application by Mail', bar: '#2b3690', hand: true, f: [SEC('1 · Applicant'), F(0, 'Last name', o.last, 4), F(1, 'First name', o.first, 4), F(2, 'Middle name', o.mid, 4), F(3, 'Date of birth', o.dob, 4), F(4, 'Sex', o.sex, 2), F(5, 'Place of birth', o.pob, 6),
    F(6, 'Social Security number', o.ssn, 6), F(7, 'Daytime phone', o.phone, 6), F(8, 'Email (optional)', o.email, 6), F(9, 'Mailing address', o.addr, 12),
    SEC('2 · Most recent passport'), F(10, 'Passport number', o.pno, 6), F(11, 'Date issued', o.pdate, 6), F(12, 'Name changed since it was issued?', o.nchg, 12),
    SEC('3 · Photo and signature'), F(13, 'Photo (2 x 2 in)', o.photo, 4, { e: FC(o, o.last + o.first), tall: true }), F(14, 'Signature', o.sig, 8), F(15, 'Date signed', o.sigd, 8)] };
}
function passport(o) {
  o = Object.assign({ last: 'Rivera', given: 'Alex James', dob: '14 Feb 1990', pob: 'Denver, Colorado', issue: '05 May 2019', expiry: '04 May 2029', photo: 'Taken Apr 2019', face: '🙂', no: 'SAMPLE-0001' }, o || {});
  return { t: 'Previous passport · data page', bar: '#14233f', f: [F(106, 'Photo', o.photo, 4, { e: FC(o, o.last + String(o.given).split(' ')[0]), tall: true, rows: 3 }), F(100, 'Surname', o.last, 8), F(101, 'Given names', o.given, 8), F(107, 'Passport no.', o.no, 8),
    F(102, 'Date of birth', o.dob, 4), F(103, 'Place of birth', o.pob, 8), F(104, 'Date of issue', o.issue, 6), F(105, 'Date of expiry', o.expiry, 6)] };
}
function license(o) {
  o = Object.assign({ name: 'Maria Lopez', dob: '30 Apr 1988', no: 'SAMPLE-D123', exp: 'Valid, expires 2029', face: '🙂' }, o || {});
  return { t: 'Driver license · sample', bar: '#0f6b7a', f: [F(205, 'Photo', 'On license', 4, { e: FC(o, o.name), tall: true, rows: 3 }), F(200, 'Name', o.name, 8), F(201, 'Date of birth', o.dob, 8), F(203, 'Expires', o.exp, 8), F(202, 'License no.', o.no, 12)] };
}
function bcert(o) {
  o = Object.assign({ name: 'Maria Elena Lopez', dob: '30 Apr 1988', pob: 'Austin, TX', par: 'Jose Lopez and Ana Lopez', seal: 'Raised registrar seal', filed: 'Filed 4 May 1988' }, o || {});
  return { t: 'Birth certificate · sample', bar: '#8a5a00', f: [F(300, 'Name at birth', o.name, 12), F(301, 'Date of birth', o.dob, 6), F(302, 'Place of birth', o.pob, 6), F(303, 'Parents', o.par, 12), F(304, 'Seal', o.seal, 6), F(305, 'Date filed', o.filed, 6)] };
}

const CATS = [
  { id: 'svc', e: '💵', n: 'Service & Fees', d: 'Routine vs. expedite, and urgent travel within 14 days.' },
  { id: 'pay', e: '💳', n: 'Payments & Fees', d: 'Card-only counter, what each applicant owes, and who gets which payment.' },
  { id: 'cour', e: '📦', n: 'Courier Procedure', d: 'Manifests, 5-day prep, TDIS entry, receipts, batching and the Congressional courier.' },
  { id: 'chk', e: '🧾', n: 'Check Review', d: 'Courier / 5-day service: which checks you can take and which go back.' },
  { id: 'photo', e: '📸', n: 'Photo Review', d: 'Old photos, glasses, head coverings, print quality.' },
  { id: 'id', e: '🆔', n: 'ID & Photocopies', d: 'Copies of the ID, front and back, so the specialist can verify identity.' },
  { id: 'info', e: '📝', n: 'Missing Information', d: 'SSN, phone, name mismatches and extra forms for special cases.' },
  { id: 'orig', e: '📜', n: 'Original Documents', d: 'Birth, marriage and naturalization documents, and keeping a record.' }
];

function chk(o) {
  o = Object.assign({ b: 900, no: '1042', payer: 'Ana M. Rivera', addr: '14 Pine Street, Austin TX 78701', date: 'Oct 2, 2026', to: 'U.S. Department of State', num: '130.00', words: 'One hundred thirty and 00/100', memo: 'Ana M. Rivera, passport', sig: 'Ana M. Rivera', t: 'Check · sample' }, o || {});
  const b = o.b;
  return { t: o.t, bar: '#2c6e49', paper: '#f4fbf3', hand: true, f: [F(b, 'Payer name (printed)', o.payer, 6), F(b + 1, 'Payer address (printed)', o.addr, 6), F(b + 2, 'Check no.', o.no, 3), F(b + 3, 'Date', o.date, 3), F(b + 4, 'Pay to the order of', o.to, 6), F(b + 5, 'Amount (numbers)', o.num ? '$ ' + o.num : '', 4), F(b + 6, 'Amount (words)', o.words, 8), F(b + 7, 'Memo / applicant name', o.memo, 6), F(b + 8, 'Signature', o.sig, 6)] };
}
const U = 'https://travel.state.gov/content/travel/en/passports/';
// Fee schedule used in the Payments & Fees cases. Edit here if the fee chart changes (all amounts in USD).
// Application fee goes to the Department of State; the $35 execution fee goes to the acceptance facility.
const FEE = { bookAdult: 130, bookMinor: 100, cardAdult: 30, cardMinor: 15, exec: 35, expedite: 60, delivery: 26.87 };
const CASES = [
  { id: 1, cat: 'svc', delay: 4, title: 'Wants the commemorative design',
    story: 'Maria is applying for a first adult passport book. She has no trips planned. She just loves the new 250th anniversary commemorative design and asks if she has to pay extra to get it.',
    q: 'How do you set up her service?',
    o: ["Process it as routine with no expedite fee", "Add the $60 expedite fee so the design arrives sooner", "Send her to an urgent passport agency appointment", "Ask her to wait until she has a trip planned"],
    c: [0], why: 'Choosing the commemorative design is not a reason to expedite. With no travel coming up, routine service is correct and the $60 expedite fee is optional, not required. Do not charge it by default.', ref: U + 'how-apply/fees.html' },
  { id: 2, cat: 'svc', delay: 10, title: 'Flying to Lisbon in 10 days',
    story: 'Daniel has a flight booked in 10 days and has no passport. He wants to hand in his application today and hopes it arrives in time.',
    q: 'What is the right advice?',
    o: ["Explain travel within 14 days needs an agency appointment; expedite alone is not enough", "Take it as routine, since most passports arrive within ten days", "Add the $60 expedite fee and mail it, which is enough for his flight", "Tell him nothing can be done and he should rebook his flight"],
    c: [0], why: 'Urgent travel (within 14 calendar days) is handled by an in-person appointment at a passport agency or center. The State Department does not recommend mailing or using an acceptance facility when travel is less than 2 to 3 weeks away. Expedite adds $60 but does not guarantee arrival in time.', ref: U + 'get-fast.html' },
  { id: 3, cat: 'svc', delay: 5, title: 'Trip in six weeks',
    story: 'Priya travels to Mexico in about six weeks. She asks whether she needs an urgent appointment.',
    q: 'What do you tell her?',
    o: ["Routine is fine; offer the optional $60 expedite if she wants it faster", "Book her an urgent appointment at a passport agency this week", "Make her wait to apply until closer to her travel date", "Tell her the $60 expedite fee is required for travel to Mexico"],
    c: [0], why: 'Travel six weeks away is outside the 14-day urgent window, so no urgent appointment is needed. Expedite service ($60 extra) is simply an option she can choose for faster processing. Let the applicant decide.', ref: U + 'how-apply/fees.html' },
  { id: 4, cat: 'svc', delay: 7, title: 'Needs a foreign visa',
    story: 'Omar leaves in 24 days and needs a foreign visa before he can board. He asks if he qualifies for an urgent appointment.',
    q: 'What applies here?',
    o: ["Yes, travel within 28 days that needs a foreign visa can qualify for an agency appointment", "No, urgent appointments are only for travel within 14 days, with no exceptions", "Yes, but only if he sends the application by mail rather than in person", "Only if his visa application was already denied once before"],
    c: [0], why: 'The urgent window is 14 days, extended to 28 days when a foreign visa is needed. He can book an in-person appointment at a passport agency, with proof of travel.', ref: U + 'get-fast.html' },
  { id: 5, cat: 'photo', delay: 8, title: 'The reused photo',
    story: 'Linda brings a photo and says she used the same one from her last passport application. The print date on the back is from two years ago.',
    q: 'What do you do with the photo?',
    o: ["Reject it; a new photo taken within the last 6 months is required", "Accept it if she signs the back of the photo to confirm it is her", "Accept it, because it is the same person as in the old application", "Accept it and note the print date for the specialist to review"],
    c: [0], why: 'The photo must be recent, taken within the last 6 months, and show your current appearance. A reused older photo causes the application to be suspended while the applicant sends a new one.', ref: U + 'how-apply/photos.html' },
  { id: 6, cat: 'photo', delay: 8, title: 'Glasses in the photo',
    story: 'Tom wears his glasses in the photo and says he always wears them. He has no medical note.',
    q: 'Your decision?',
    o: ["Reject it; glasses are not allowed unless a signed medical statement says they cannot be removed", "Accept it if there is no glare, since he says he always wears them", "Accept it and have him write the reason on the application", "Ask for a new photo taken with lightly tinted lenses instead"],
    c: [0], why: 'Glasses are not allowed in passport photos. The only exception is when they cannot be removed for a medical reason, which needs a signed statement from a medical professional. Catch this at the counter or the application is suspended.', ref: U + 'how-apply/photos.html' },
  { id: 7, cat: 'photo', delay: 7, title: 'Head covering, no statement',
    story: 'Amina wears a head covering for religious reasons in her photo. Her whole face is visible. She did not bring any statement.',
    q: 'What do you do?',
    o: ["Have her sign a statement that it is worn daily for religious reasons, and attach it", "Tell her to mail the signed statement in later, after the application", "Accept the photo as is, because her whole face is visible", "Reject the photo, because head coverings are never allowed"],
    c: [0], why: 'A head covering is allowed only for religious or medical reasons, and needs a signed statement saying it is worn daily for that reason (a medical one from a doctor). The face must still be fully visible from chin to forehead. Collect it before submitting, so the application is not suspended.', ref: U + 'how-apply/photos.html' },
  { id: 8, cat: 'photo', delay: 6, title: 'Printed at home',
    story: 'Carlos hands you a 2x2 photo printed on plain office paper. There is a visible shadow on the left side of his face.',
    q: 'Spot every problem. Select all that apply.',
    multi: true,
    o: ["The background looks white, so the photo is acceptable", "Plain office paper is not acceptable; it must be photo-quality paper", "Shadows on the face are not acceptable", "The 2 x 2 inch size is correct, so nothing else matters"],
    c: [1, 2], why: 'Photos must be printed on matte or glossy photo-quality paper, with no shadows on the face or behind the head. The 2x2 size is only one of the requirements, so a correct size does not make the photo acceptable.', ref: U + 'how-apply/photos.html' },
  { id: 9, cat: 'id', delay: 9, title: 'Driver license at the window',
    story: 'Jessica gives you her driver license as her primary ID. She does not have any photocopies with her.',
    q: 'Select all the right steps.',
    multi: true,
    o: ["Copy only the front of the license, since the back has no photo", "Skip the copy, because you already looked at the original ID", "Copy front and back on one side of one sheet of plain white 8.5 x 11 paper", "Return the original ID to the applicant after checking it", "Keep the original ID and attach it to the application"],
    c: [2, 3], why: 'Applicants must submit a photocopy of the front and back of the ID, on one side of plain white paper. Without it the specialist cannot verify identity and the application is delayed. The original ID stays with the applicant.', ref: U + 'need-passport/apply-in-person.html' },
  { id: 10, cat: 'id', delay: 6, title: 'The copy that was forgotten',
    story: 'You are about to seal Rosa\'s packet and notice there is no photocopy of her ID in it. She is still at your window.',
    q: 'What is the best move?',
    o: ["Make the front and back copy now, check the original, and attach it", "Ask her to mail a copy in later, once the application is sealed", "Let it go, because the specialist can compare her signature", "Write the license number on the form instead of making a copy"],
    c: [0], why: 'Fix gaps before the packet is sent. A missing ID copy means the specialist has to contact the applicant or suspend the case. The check at the counter is the cheapest place to catch it.', ref: U + 'need-passport/apply-in-person.html' },
  { id: 11, cat: 'info', delay: 9, title: 'No Social Security number',
    story: 'Ken left the SSN field blank because he does not remember it and has no card on him.',
    q: 'What should you do?',
    o: ["Stop; he completes the SSN, or the required statement if he has none", "Leave it blank, because the specialist can look it up later", "Accept it and ask him to call in the number when he finds it", "Write in zeros, so the field is not empty on the form"],
    c: [0], why: 'An SSN is required on the application. If the applicant has never been issued one, a signed statement is needed and a fee may apply. A blank SSN delays the whole case.', ref: U + 'need-passport/apply-in-person.html' },
  { id: 12, cat: 'info', delay: 10, title: 'Different names on documents',
    story: 'Her driver license reads "Maria Lopez-Ruiz". Her birth certificate reads "Maria Lopez". She mentions she got married a few years ago.',
    q: 'What do you collect?',
    o: ["Collect the marriage certificate as proof of the name change, with a copy", "Collect a signed note from her explaining why the names differ", "Collect nothing, because the two names are close enough to match", "Collect a new photo showing her married name on the back"],
    c: [0], why: 'When the name on the application differs from the citizenship evidence, the applicant needs a legal name change document, such as a marriage certificate or court order. Submit the original and a photocopy so the specialist can connect the names.', ref: U + 'need-passport/apply-in-person.html' },
  { id: 13, cat: 'info', delay: 4, title: 'No phone number',
    story: 'The applicant left the phone number and email fields empty because they do not like getting calls.',
    q: 'What do you tell them?',
    o: ["Explain the specialist may need to reach them, and complete the contact fields", "Write N/A, since contact details are optional for a passport application", "Use the facility's phone number so the specialist can reach someone", "Accept it as is, because nobody ever needs to contact applicants"],
    c: [0], why: 'A complete phone number and email are how the specialist reaches an applicant about a missing item. With no way to reach them, a small problem can become a long delay.', ref: U + 'need-passport/apply-in-person.html' },
  { id: 14, cat: 'info', delay: 12, title: 'Child with one parent',
    story: 'A mother arrives with her 12-year-old to apply for a passport. The father is not present and has not signed anything.',
    q: 'What is needed?',
    o: ["Both parents appear, or the absent parent signs a notarized DS-3053 with an ID copy", "Call the father on speaker and note his verbal consent on the form", "Accept the mother's signature alone, since she brought the child in", "Mail the application and let the father sign it at home later"],
    c: [0], why: 'For applicants under 16, both parents or guardians must consent. If one cannot appear, a notarized DS-3053 with a copy of their ID is the extra form that prevents suspension.', ref: U + 'need-passport/under-16.html' },
  { id: 15, cat: 'info', delay: 8, title: 'Stolen passport',
    story: 'Sam says his passport was stolen last month and wants to replace it.',
    q: 'Which extra form is needed?',
    o: ["DS-64 (lost or stolen statement) together with a DS-11 in person", "DS-82 renewal form sent by mail with a copy of the police report", "A police report alone, filed with the facility instead of a form", "No extra form, since a stolen passport is handled like a renewal"],
    c: [0], why: 'A lost or stolen passport cannot be renewed by mail. The applicant applies in person with the DS-11 and also submits the DS-64 statement.', ref: U + 'have-passport/lost-stolen.html' },
  { id: 16, cat: 'orig', delay: 10, title: 'Only a copy of the birth certificate',
    story: 'Nina brings a photocopy of her birth certificate and says the original is in a safe at home.',
    q: 'Can you accept this as citizenship evidence?',
    o: ["No, original or certified evidence is required, plus a photocopy", "Yes, if she signs a statement that the copy is genuine", "Yes, because a clear photocopy is acceptable for citizenship", "Yes, if you take a photo of the document with your phone"],
    c: [0], why: 'Citizenship evidence such as a birth certificate must be the original or a certified copy with a registrar seal. A photocopy alone is never accepted, and the case will be suspended while the applicant finds the original.', ref: U + 'need-passport/apply-in-person.html' },
  { id: 17, cat: 'orig', delay: 7, title: 'Handing over the original',
    story: 'Ahmed gives you his certified birth certificate and marriage certificate. He asks if he gets them back at the counter.',
    q: 'Select the right actions.',
    multi: true,
    o: ["Record in your log which original documents were collected", "Photocopy each document on one side of plain 8.5 x 11 paper", "Say nothing, he will find out later", "Give them back after copying, the copy is enough", "Tell him the originals go with the application and are mailed back separately from the passport"],
    c: [0, 1, 4], why: 'Originals travel with the application so the specialist can verify them. Keep a record of what was collected, and set expectations: documents come back in a separate mailing, usually not at the same time as the passport.', ref: U + 'need-passport/apply-in-person.html' },
  { id: 18, cat: 'orig', delay: 9, title: 'Naturalization certificate',
    story: 'Elena is a naturalized citizen. She gives you her naturalization certificate as proof of citizenship.',
    q: 'Which is right?',
    o: ["Accept the original, log it, and tell her it is mailed back separately", "Return it to her, because only birth certificates count as citizenship proof", "Photograph it with the work phone and hand the original back", "Ask her to mail it in later with a copy of her photo ID"],
    c: [0], why: 'A naturalization certificate is valid citizenship evidence. Submit the original with the application, log it so nothing is lost, and tell the applicant about the separate return.', ref: U + 'need-passport/apply-in-person.html' },
  { id: 19, cat: 'svc', delay: 6, title: 'Passport card for a flight',
    story: "Grace is flying to Paris next month. To save money she asks for the passport card only, instead of the book.",
    q: "What do you explain?",
    o: ["The card is only for land and sea entry, so she needs the book to fly", "The card works for any international trip, including flights, and costs less", "She must buy both, because the book alone is not offered with a card", "The card is only issued to children and cannot be used by adults"],
    c: [0], why: "The passport card cannot be used for international air travel. If she flies abroad she needs the passport book (she may choose to add the card as well).", ref: U + 'how-apply/fees.html' },
  { id: 20, cat: 'svc', delay: 8, title: 'Renew by mail?',
    story: "Hector wants to renew by mail. His current passport was issued when he was 14 years old. It has not expired yet.",
    q: "Is he eligible to renew by mail?",
    o: ["No, a passport issued before age 16 cannot be renewed by mail; he applies in person", "Yes, because it has not expired, he can renew by mail with a DS-82", "Yes, if he pays the $60 expedite fee to move the renewal along", "No, he can never renew and must wait for the passport to expire"],
    c: [0], why: "Mail renewal requires the passport to have been issued when the applicant was 16 or older. A passport issued at 14 means a new DS-11 application in person, with all of the usual evidence and a photo.", ref: U + 'have-passport/renew.html' },
  { id: 21, cat: 'svc', delay: 7, title: 'The 20-year-old passport',
    story: "Walter's last passport was issued 20 years ago. He wants to just \"renew\" and brought only the old book and a new photo.",
    q: "What is the right path?",
    o: ["No, it is over 15 years old, so he applies in person with a new DS-11", "Yes, he can renew by mail since he has the old book and a new photo", "Yes, but only if he pays the $60 expedite fee with the renewal", "Not sure, so tell him to call a specialist and come back another day"],
    c: [0], why: "Mail renewal is only for passports issued within the last 15 years. Older ones need a new in-person DS-11 application. Bring the old passport too: it is submitted with the application.", ref: U + 'have-passport/renew.html' },
  { id: 22, cat: 'pay', delay: 5, title: 'Two payments, one check',
    story: "Beatrice offers a single personal check to cover everything: the passport application fee and the acceptance facility fee.",
    q: "What do you do?",
    o: ["Explain the counter takes cards only, and the two fees are separate payments", "Accept the check and let the specialist split it between the two fees", "Send the check to the Department of State along with the packet", "Hold the check at the counter until she returns with a money order"],
    c: [0], why: "The counter no longer accepts checks, money orders or cash: card payments only. The application fee (to the Department of State) and the execution fee (to the acceptance facility) are separate payments, never one combined payment.", ref: U + 'how-apply/fees.html' },
  { id: 23, cat: 'photo', delay: 6, title: 'Eyes half closed',
    story: "In Paulo's photo he is squinting and tilting his head. His mouth is slightly open as he talks.",
    q: "Your decision?",
    o: ["Reject it; a neutral expression with both eyes open is required", "Accept it for a child, but ask an adult to retake theirs", "Accept it, because he is clearly the person in the photo", "Accept it if he signs the back to confirm it is him"],
    c: [0], why: "Photos must show a neutral expression or a natural smile, both eyes open, facing the camera directly. A tilted head or half-closed eyes is a common reason for suspending the application.", ref: U + 'how-apply/photos.html' },
  { id: 24, cat: 'photo', delay: 8, title: 'The filtered selfie',
    story: "Sofia printed a selfie she took on her phone. The skin looks very smooth, and the background has been swapped to white by an app.",
    q: "What do you do?",
    o: ["Reject it; selfies and filtered or digitally altered photos are not allowed", "Accept it, because the background is now white and plain", "Accept it if it is printed on real photo-quality paper", "Accept it and write a note on it for the specialist"],
    c: [0], why: "Selfies and photos altered with filters or editing apps are not acceptable. A normal photo that shows the natural appearance is required.", ref: U + 'how-apply/photos.html' },
  { id: 25, cat: 'photo', delay: 6, title: 'Baby photo with a helping hand',
    story: "Ana brings her 3-month-old's photo. A parent's hand is visible holding the baby up on the left side of the picture.",
    q: "Is it acceptable?",
    o: ["No: no hand or person may appear, so retake the photo on a plain white sheet", "Yes, babies need support, so a parent's hand is allowed in the photo", "Yes, as long as the hand is small and does not cover the face", "Yes, but only for babies under six months old"],
    c: [0], why: "Nobody else (including a hand) may be in the photo. For infants, lay the baby on a plain white sheet and photograph from above. A visible hand will get the photo rejected.", ref: U + 'how-apply/photos.html' },
  { id: 26, cat: 'photo', delay: 6, title: 'Earbuds and a cap',
    story: "Jordan's photo shows him wearing a baseball cap and wireless earbuds.",
    q: "What do you say?",
    o: ["Not acceptable: hats and headphones are not allowed, apart from a signed religious or medical covering", "Only the earbuds are a problem; the plain baseball cap is allowed", "Fine, because a plain cap does not hide any part of the face", "Fine, he still looks like himself and both ears are visible"],
    c: [0], why: "Hats, headphones and wireless hands-free devices are not allowed. Only a religious or medical head covering is accepted, with a signed statement, and the face must be fully visible.", ref: U + 'how-apply/photos.html' },
  { id: 27, cat: 'photo', delay: 5, title: 'The uncut 4x6 print',
    story: "Mei hands you a 4x6 inch drugstore print that has two photos on it, still uncut.",
    q: "What is needed?",
    o: ["Have her cut one photo to exactly 2 x 2 inches, or retake it", "Accept the uncut 4x6 print as it is, with both photos on it", "Reject it only because it has two photos on the same sheet", "Staple the whole sheet to the application for the specialist"],
    c: [0], why: "The photo must be 2 x 2 inches (51 x 51 mm). An uncut print will not be accepted, so make sure it is trimmed correctly before it goes in the packet.", ref: U + 'how-apply/photos.html' },
  { id: 28, cat: 'id', delay: 9, title: 'Expired driver license',
    story: "Dean's driver license expired three months ago. It is his only photo ID.",
    q: "What do you do?",
    o: ["Do not accept it as primary ID; ask for another valid ID or an identifying witness", "Accept it, but charge the expedite fee for the added verification", "Accept it and photocopy it, because it expired only three months ago", "Accept it, because he is obviously the same person in the photo"],
    c: [0], why: "Primary ID must be current (not expired) and undamaged. An expired license is not accepted, so look for another valid ID such as a current passport or state ID.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 29, cat: 'id', delay: 10, title: 'No photo ID at all',
    story: "Lucille has no photo ID. She brought a neighbor who has known her for years.",
    q: "What form can solve this?",
    o: ["DS-71, an identifying witness affidavit signed in front of you, with the witness's ID copied", "DS-64, the lost or stolen statement, signed by her neighbor", "DS-3053, the parental consent form, signed by a witness", "None, because she cannot apply without a photo ID of her own"],
    c: [0], why: "An applicant with no acceptable ID may use an identifying witness who knows them. The witness completes form DS-71 in front of the agent and shows valid ID, with a photocopy for the packet.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 30, cat: 'id', delay: 6, title: 'Both sides, different pages',
    story: "A trainee copied Erik's driver license front on one sheet and the back on a second sheet, using double-sided printing.",
    q: "What is wrong?",
    o: ["It must be one side of one sheet; redo the copy without duplex", "It should be in color, so redo the copy on the color copier", "Only the front of the license is required, so the back can go", "Nothing is wrong, since both sides are covered by two sheets"],
    c: [0], why: "The copy of the ID must be front and back on one side of a single 8.5 x 11 sheet of plain white paper. Double-sided or split copies are difficult to scan and cause delays.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 31, cat: 'id', delay: 9, title: 'Signed at home',
    story: "Yuki arrives with the DS-11 filled out and already signed at home in advance.",
    q: "What do you do?",
    o: ["Do not accept the signature; she signs a fresh DS-11 in front of you", "Cross out the signature and keep the form she brought in", "Accept it, because a signature is a signature wherever it was made", "Sign it yourself on her behalf to save time"],
    c: [0], why: "The applicant must sign the DS-11 in your presence, after you verify identity and administer the oath. A pre-signed form is invalid and must be replaced.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 32, cat: 'info', delay: 10, title: 'Child stays in the car',
    story: "A father brings the DS-11 and the photo for his 8-year-old son, who is waiting at home. He says the form is complete.",
    q: "What is required?",
    o: ["The child must appear in person; under-16 applicants cannot apply without being present", "Accept it, because the photo is recent and the parent signed the form", "Accept it and add a note for the specialist about the absent child", "Accept it if the father brings a copy of the child's birth certificate"],
    c: [0], why: "Children under 16 must appear in person with their parent or guardian, even infants. Both parents consent (or one provides DS-3053). Without the child, the application cannot be accepted.", ref: U + 'need-passport/under-16.html' },
  { id: 33, cat: 'info', delay: 8, title: 'The old passport at home',
    story: "Nadia needs a new passport and says her old passport is at home. It is valid and undamaged.",
    q: "What do you tell her?",
    o: ["Her recent passport must be submitted with the application, so she returns with it", "Photocopy the old passport only and keep the original at home", "Have her mail the old passport in later by regular mail", "Leave it at home, because a valid passport is not needed"],
    c: [0], why: "A previous passport that is available must be submitted with the application. It is cancelled and returned. Forgetting it can cause delays or a request for more evidence.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 34, cat: 'orig', delay: 10, title: 'Short-form birth certificate',
    story: "Rafael's birth certificate is a small wallet-size abstract with his name, date and place of birth. It does not list his parents.",
    q: "Can you accept it?",
    o: ["No, birth evidence must list the parents' full names; ask for the long-form copy", "Yes, because it shows birth in the U.S. with a date and place", "Yes, but add a note for the specialist about the missing parents", "Yes, if he signs a statement listing his parents' names"],
    c: [0], why: "A birth certificate used as evidence must list the applicant's full name, date and place of birth and the full names of the parents, with the registrar's seal. Short forms are a common cause of suspension.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 35, cat: 'orig', delay: 8, title: 'The church marriage certificate',
    story: "Helen needs to document her name change. She hands you a decorative marriage certificate signed by her pastor.",
    q: "Is it enough?",
    o: ["No, it must be the certified civil record with the issuing authority's seal", "Yes, if she also brings a photocopy of the certificate", "Yes, but only for a name change and not for citizenship", "Yes, any marriage certificate signed by an officiant will do"],
    c: [0], why: "A name change must be documented with a certified civil record, such as a marriage certificate issued by the government authority. Decorative or religious certificates are not accepted.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 36, cat: 'orig', delay: 8, title: 'Born abroad to U.S. parents',
    story: "Isabel was born abroad to U.S. citizen parents. She brings a Consular Report of Birth Abroad (FS-240).",
    q: "How do you treat it?",
    o: ["Accept it: copy it, include the original, log it, and say it returns separately", "Reject it, because only U.S. birth certificates count as citizenship proof", "Return it to her, because a consular report is not needed for citizenship", "Accept only a photocopy of it, and keep the original at home"],
    c: [0], why: "A Consular Report of Birth Abroad is valid proof of U.S. citizenship. Treat it like any original: copy it, send the original, record it in your log and set the applicant's expectations about the separate return.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 37, cat: 'orig', delay: 9, title: 'Late-filed birth record',
    story: "Tony's birth certificate was filed when he was seven years old. The certificate shows the late filing date.",
    q: "What is the next step?",
    o: ["Ask for early records like baptismal or hospital records, since it was filed late", "Ask him for a new copy of the certificate with today's date on it", "Reject the application, because late-filed certificates are never valid", "Accept it, because a late filing date is not a problem at all"],
    c: [0], why: "A birth certificate filed more than one year after birth is considered late-filed. Additional evidence such as early baptismal, hospital or school records is needed, or the case is suspended.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 38, cat: 'orig', delay: 7, title: 'The missing entry in the log',
    story: "At end of day you count the documents and find one original marriage certificate in the tray that is not in your log.",
    q: "Best practice?",
    o: ["Find the application it belongs to, log it, attach it, and tell your supervisor", "Throw it away, because it is not in the log and cannot be matched", "Mail it to the applicant with no record, to avoid delays", "Leave it in the tray overnight and sort it out tomorrow"],
    c: [0], why: "Good practice for acceptance agents is to keep an accurate record of every original document handled, so that the specialist gets it with the right application and nothing is lost. Follow your office procedure and notify your supervisor.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 44, cat: 'svc', delay: 7, spot: true, multi: true, title: "Cashier: fee worksheet",
    story: "A customer with a trip in five months and no request to hurry is at your window. Check the fee worksheet.",
    q: "Tap the lines that are wrong.", o: [], c: [3, 4],
    docs: [{ t: "Customer information", bar: "#6a3d8f", f: [{ i: 0, k: "Departure", v: "In 5 months" }, { i: 1, k: "Service requested", v: "Routine" }] },
      { t: "Fee worksheet · mock", bar: "#8a5a00", f: [{ i: 2, k: "Application fee", v: "Payable to U.S. Department of State" }, { i: 3, k: "Expedite fee", v: "$60 added" }, { i: 4, k: "Execution fee", v: "Payable to U.S. Department of State" }, { i: 5, k: "Payments", v: "2 separate payments" }] }],
    why: "The customer asked for routine service and travels in five months, so the $60 expedite fee should not be added unless they choose it. The execution fee goes to the acceptance facility, separate from the application fee paid to the Department of State.", ref: U + 'how-apply/fees.html' },
  { id: 45, cat: 'svc', delay: 7, spot: true, multi: true, title: "Greeter: the check-in queue",
    story: "Four people are waiting. You have a minute with each at the door. Who needs a flag before they reach the window?",
    q: "Tap everyone with an issue.", o: [], c: [0, 1, 2],
    docs: [{ t: "Check-in queue · mock", bar: "#0f6b7a", f: [{ i: 0, k: "Applicant A", v: "Flying in 6 days, no passport", e: "✈️" }, { i: 1, k: "Applicant B", v: "Photo taken 9 months ago", e: "📸" }, { i: 2, k: "Applicant C", v: "Driver license expired last month", e: "🆔" }, { i: 3, k: "Applicant D", v: "Photo from last week, valid ID, form not signed yet", e: "😊" }] }],
    why: "A: travel within 14 days means an urgent in-person appointment at a passport agency. B: the photo must be within 6 months. C: ID must be valid. D is fine: the DS-11 must be signed in front of the agent, so it should not be signed yet.", ref: U + 'get-fast.html' },
  { id: 46, cat: 'photo', delay: 7, spot: true, multi: true, title: "Photo check sheet",
    story: "Run through the photo at the greeter desk. A head covering statement is attached and signed.",
    q: "Tap every item that fails.", o: [], c: [0, 1],
    docs: [{ t: "Photo check sheet · mock", bar: "#6a3d8f", f: [{ i: 0, k: "Date taken", v: "About 9 months ago", e: "🗓️" }, { i: 1, k: "Glasses", v: "Worn, no medical statement", e: "👓" }, { i: 2, k: "Head covering", v: "Religious, signed statement attached", e: "🧕" }, { i: 3, k: "Background", v: "Plain white", e: "⬜" }, { i: 4, k: "Size", v: "2 x 2 inches", e: "📏" }, { i: 5, k: "Expression", v: "Neutral", e: "🙂" }] }],
    why: "The photo is too old (must be within the last 6 months) and glasses are not allowed without a medical statement. The head covering is fine with the signed statement, and background, size and expression pass.", ref: U + 'how-apply/photos.html' },
  { id: 47, cat: 'orig', delay: 9, spot: true, multi: true, title: "Packet checklist vs. the log",
    story: "Before sealing the packet, compare the documents received with the original-document log.",
    q: "Tap every item that is a problem.", o: [], c: [1, 3],
    docs: [{ t: "Packet checklist · mock", bar: "#8a5a00", f: [{ i: 0, k: "Birth certificate (original)", v: "Received · logged", e: "📜" }, { i: 1, k: "Marriage certificate (original)", v: "Received · NOT logged", e: "💍" }, { i: 2, k: "Driver license copy", v: "Front and back on one sheet", e: "🆔" }, { i: 3, k: "Previous passport", v: "Received · NOT logged", e: "📘" }, { i: 4, k: "Photo", v: "Attached, 2 x 2 in", e: "📸" }] }],
    why: "Every original that leaves the customer's hands should be recorded. The marriage certificate and the previous passport are missing from the log, so the specialist and the customer have no record if something goes missing.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 40, cat: 'svc', delay: 10, spot: true, multi: true, title: "DS-82 renewal, same photo",
    story: "Sam hands you a DS-82 renewal form and the old passport. Compare the two documents carefully.",
    q: "Tap every problem. Two things are wrong.", o: [], c: [104, 13], eq: { 11: 104 },
    docs: [passport({ last: 'Ortega', given: 'Sam Luis', dob: '12 Aug 2004', pob: 'Tucson, Arizona', issue: '20 Mar 2020', expiry: '19 Mar 2025', photo: 'Taken Mar 2020', face: '🙂', no: 'SAMPLE-0002' }),
      ds82({ dob: '12 Aug 2004', pdate: '20 Mar 2020', photo: 'Taken Mar 2020', face: '🙂' })],
    why: "1) The passport was issued in March 2020 when Sam was 15. A passport issued before age 16 cannot be renewed by mail with a DS-82, so this becomes a new in-person DS-11. 2) The photo on the DS-82 is the same photo as on the old passport (Mar 2020). A new photo from the last 6 months is required.", ref: U + 'have-passport/renew.html' },
  { id: 43, cat: 'info', delay: 9, spot: true, multi: true, title: "Data entry: typed vs. documents",
    story: "You typed the DS-11 data from the documents. Re-check the entry screen against the source documents before you save.",
    q: "Tap each entry field that does not match its source.", o: [], c: [1, 2],
    docs: [{ t: 'Entry screen · sample', bar: '#1b3a6b', mono: true, f: [F(0, 'Surname', 'Nguyen', 4), F(1, 'Date of birth', '03/14/1990', 4), F(2, 'SSN', 'XXX-XX-4321', 4)] },
      { t: 'Source documents', bar: '#8a5a00', f: [F(3, 'Birth certificate: surname', 'Nguyen', 6), F(4, 'Birth certificate: DOB', '03/04/1990', 6), F(5, 'Social Security card', 'XXX-XX-4231', 12)] }],
    why: "The DOB was typed 14 instead of 04, and the SSN digits were transposed (4321 vs 4231). Mismatched data causes suspensions and identity delays. Enter exactly what the documents show and double-check numbers.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 48, cat: 'info', delay: 10, spot: true, multi: true, title: "Child, one parent present",
    story: "A mother applies for her 9-year-old. The child and mother are at the window, the father is not.",
    q: "Tap everything missing.", o: [], c: [3, 4],
    docs: [{ t: 'DS-11 minor packet · sample', bar: '#1b3a6b', f: [F(0, 'Applicant', 'Child, age 9, present', 12, { e: '🧒' }), F(1, 'Parent 1', 'Present, ID copy attached', 6, { e: '👩' }), F(2, 'Parent 2', 'Not present', 6, { e: '👨' }), F(3, 'DS-3053 notarized consent', '', 6), F(4, 'Parent 2 ID photocopy', '', 6)] }],
    why: "When the second parent cannot appear, the packet needs a notarized DS-3053 statement of consent plus a photocopy of that parent's ID. Without both, the application is suspended.", ref: U + 'need-passport/under-16.html' },
  { id: 50, cat: 'svc', delay: 6, spot: true, multi: true, title: "Renewal that may be clean",
    story: "Today is 07 Dec 2026. Sam renews by mail with a DS-82 and brings the old passport and a new photo. Check it carefully: sometimes everything is fine.",
    q: "Tap any problem, or submit with nothing flagged if the packet is clean.", o: [], c: [],
    docs: [passport({ last: 'Ortega', given: 'Sam Luis', dob: '12 Aug 1990', pob: 'Tucson, Arizona', issue: '14 Jun 2018', expiry: '13 Jun 2028', photo: 'Taken Jun 2018', face: mkFace(77, { hairStyle: 'buzz' }), no: 'SAMPLE-0002' }), ds82({ face: mkFace(78, { hairStyle: 'short', mouth: 'smile' }) })],
    why: "This packet is clean: the passport was issued in 2018 when the applicant was 27 (adult, within 15 years), the DS-82 data matches, and the photo is new (taken last week, different from the 2018 photo). Not every packet has a problem, so do not hold up good ones.", ref: U + 'have-passport/renew.html' },
  { id: 52, cat: 'id', delay: 9, spot: true, multi: true, title: "ID and copy problems",
    story: "The customer's only ID is a driver license. A colleague made a copy. Today is 07 Dec 2026.",
    q: "Tap everything wrong.", o: [], c: [203, 410],
    docs: [license({ name: 'Dean Murphy', dob: '11 Jan 1982', exp: 'Expired 3 months ago', no: 'SAMPLE-D456' }),
      { t: 'Copy made at the window', bar: '#6a3d8f', f: [F(410, 'Photocopy of ID', 'Front only, back not copied', 6, { e: '🖨️' }), F(411, 'Paper', 'Plain white 8.5 x 11', 6, { e: '📄' })] }],
    why: "The license expired three months ago, so it cannot be primary ID. The photocopy must show the front and back on one side of a single sheet. The paper is fine.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 53, cat: 'info', delay: 9, spot: true, multi: true, title: "Data entry: the missing letter",
    story: "Compare the DS-11 entry screen with the birth certificate. Be precise.",
    q: "Tap each typed field that is wrong.", o: [], c: [1],
    docs: [{ t: 'Entry screen · sample', bar: '#1b3a6b', mono: true, f: [F(0, 'Surname', 'Garcia', 4), F(1, 'Given name', 'Jon', 4), F(2, 'Place of birth', 'Austin, TX', 4)] },
      bcert({ name: 'John Garcia', dob: '02 Feb 1992', pob: 'Austin, TX', par: 'Luis Garcia and Rosa Garcia' })],
    why: "The given name was typed 'Jon' but the birth certificate says 'John'. Enter names exactly as shown on the documents. Surname and place of birth match.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 39, cat: 'photo', delay: 8, spot: true, multi: true, title: "Same photo as the old passport",
    story: "Alex wants a new passport and filled in a DS-11. The photo attached looks very familiar. Compare it with the data page of the previous passport.",
    q: "Tap everything that should stop this packet.", o: [], c: [19],
    docs: (function () { var pf = mkFace(11, { hairStyle: 'short' }); return [passport({ face: pf }), ds11({ photo: 'Print date 04/28/2019', face: pf })]; })(),
    why: "The photo with the DS-11 carries the same Apr 2019 date as the photo on the old passport: the applicant reused the previous photo. The photo must be taken less than six months ago. Catch it at check-in, before the packet is suspended.", ref: U + 'how-apply/photos.html' },
  { id: 41, cat: 'info', delay: 10, spot: true, multi: true, title: "DS-11 with blanks",
    story: "Jamie finished the DS-11 in the waiting room. Check pages 1 and 2 before the packet goes any further. Optional items (A-Number, email, other names, address line 2) may be blank. The signature is left for the counter.",
    q: "Tap every required field that is blank.", o: [], c: [6, 7, 12, 37],
    docs: ds11({ last: 'Brooks', first: 'Jamie', mid: 'Lee', dob: '06/03/1994', sex: 'F', pob: '', ssn: '', email: '', a1: '12 Maple Street, Apt 4', city: '', phone: '(555) 0123', p1f: 'Helen Marie', p1l: '', p2f: 'Thomas Lee', p2l: 'Brooks', face: '🙂', page2: true }),
    why: "Place of birth, Social Security number, the mailing city and the parent's last name at birth are required and blank. A blank means the specialist has to contact the applicant or suspend the case. Email, A-Number, other names and address line 2 are optional, and the signature must stay blank until the applicant signs in front of you.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 42, cat: 'info', delay: 9, spot: true, multi: true, title: "Names that do not match",
    story: "Compare the application with the ID and birth certificate. The applicant mentions she married a few years ago.",
    q: "Tap what needs action.", o: [], c: [17, 200],
    docs: [ds11({ last: 'Lopez', first: 'Maria', mid: 'Elena', dob: '04/30/1988', sex: 'F', pob: 'Austin, TX', on1: '', on2: '', face: '🙂' }), license({ name: 'Maria Lopez-Ruiz' }), bcert({})],
    why: "The ID shows a different surname (Lopez-Ruiz) than the application and birth certificate, and the 'other names used' box (item 9) is blank. Complete it, and collect the legal name change document (such as the marriage certificate) with a photocopy.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 49, cat: 'id', delay: 9, spot: true, multi: true, title: "Signed at home",
    story: "Jessica arrives with the DS-11 filled in at home. She says she already signed it to save time. The ID and agent sections are still empty, as they should be at this point.",
    q: "Tap what is wrong.", o: [], c: [31],
    docs: ds11({ last: 'Hall', first: 'Jessica', mid: 'Ann', dob: '09/21/1985', sex: 'F', pob: 'Boston, MA', sig: 'Jessica A Hall', face: '🙂' }),
    why: "The form says: do not sign the application until requested to do so by the authorized agent who will administer the oath. A pre-signed form is not valid. Have her complete a fresh DS-11 and sign in front of you after you verify her identity.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 54, cat: 'id', delay: 9, spot: true, multi: true, title: "Your own block is incomplete",
    story: "You administered the oath on Dean's DS-11. Before you seal the packet, check the identifying-document and acceptance-agent sections.",
    q: "Tap every item you still need to complete.", o: [], c: [25, 26, 28],
    docs: ds11({ last: 'Murphy', first: 'Dean', mid: 'Michael', dob: '01/11/1982', pob: 'Chicago, IL', idType: "Driver's License", idName: 'Dean Michael Murphy', idIssue: '03/12/2023', idExp: '03/12/2031', idState: 'ST', idNo: '', agSig: '', agDate: '12/07/2026', agId: '', fac: 'Springfield Main Library', facId: 'SAMPLE-14', accBy: 'Acceptance Agent', sig: 'Dean M Murphy', face: '🙂' }),
    why: "The ID number, your signature as the person authorized to accept applications, and your Agent ID number are blank. The specialist cannot verify the identity or the oath without them. The facility information, dates and ID details are done.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 55, cat: 'id', delay: 5, spot: true, multi: true, title: "Fully completed DS-11",
    story: "Carlos hands you the DS-11 after signing in front of you and showing his license. Check both pages carefully. Sometimes everything is fine.",
    q: "Tap any problem, or submit with nothing flagged if the packet is clean.", o: [], c: [],
    docs: ds11({ last: 'Mena', first: 'Carlos', mid: 'Andres', dob: '08/19/1991', pob: 'Houston, TX', anum: '', email: 'carlos@example.com', idType: "Driver's License", idName: 'Carlos Andres Mena', idIssue: '05/10/2024', idExp: '05/10/2032', idState: 'ST', idNo: 'SAMPLE-D555', agSig: 'Agent signature', agDate: '12/07/2026', agId: 'A-1042', accBy: 'Acceptance Agent', fac: 'Springfield Main Library', facId: 'SAMPLE-14', sig: 'Carlos A Mena', page2: true, p1f: 'Jose Luis', p1l: 'Mena', p2f: 'Rosa Maria', p2l: 'Vega', face: '🙂' }),
    why: "This DS-11 is complete: personal data, parents, ID details, the agent block and the applicant's signature are all filled. Not every packet has a problem, so do not hold up good ones.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 56, cat: 'svc', delay: 9, spot: true, multi: true, title: "DS-5504: is she eligible?",
    story: "Maria wants to use the DS-5504 (name change within one year). She married three months ago. Today is 12/07/2026. Check the passport and the form.",
    q: "Tap what makes this packet ineligible for a DS-5504.", o: [], c: [104], eq: { 515: 104 },
    docs: [passport({ last: 'Lopez', given: 'Maria Elena', dob: '04/30/1988', pob: 'Austin, TX', issue: '10/10/2025', expiry: '10/09/2035', photo: 'Taken Oct 2025', face: '🙂', no: 'SAMPLE-1001' }), ds5504({ pbookDate: '10/10/2025' })[0]],
    why: "The DS-5504 can be used for a name change only if the name changed less than one year after the passport was issued AND the passport was issued less than one year ago. This passport was issued in Oct 2025, over a year ago, so Maria must apply on a DS-11 in person.", ref: U + 'have-passport/renew.html' },
  { id: 57, cat: 'orig', delay: 9, spot: true, multi: true, title: "DS-5504 packet: name-change proof",
    story: "A DS-5504 with a name change came in the mail slot at your window. Compare the form with the checklist of what is attached. Today is 12/07/2026 and the passport was issued 03/15/2026.",
    q: "Tap everything missing from the packet.", o: [], c: [900],
    docs: [ds5504({}), { t: 'Packet checklist · sample', bar: '#8a5a00', paper: '#fffef9', f: [F(900, 'Certified marriage certificate (proof of name change)', '', 6), F(901, 'Most recent passport book', 'Attached', 6, { e: '📘' }), F(902, 'Photo', 'Attached, 4 staples in corners', 6, { e: '📸' }), F(903, 'Signature on page 1', 'Signed', 6, { e: '✍️' })] }],
    why: "A name change on a DS-5504 needs an official certified name change document, such as a marriage certificate or court order, plus the most recent passport. The certificate is the missing item. The passport, photo and signature are fine.", ref: U + 'have-passport/renew.html' },
  { id: 58, cat: 'info', delay: 10, spot: true, multi: true, title: "DS-3053 consent: too old",
    story: "A mother applies for her 8-year-old. The father's notarized DS-3053 looks complete. Today is 12/07/2026.",
    q: "Tap the problem with the consent form.", o: [], c: [614], eq: { 610: 614 },
    docs: ds3053({ d1: '08/10/2026', nDate: '08/10/2026' }),
    why: "The consent is valid for 90 days from the notary's signed date. It was notarized 08/10/2026, which is four months ago, so new consent is required.", ref: U + 'need-passport/under-16.html' },
  { id: 59, cat: 'info', delay: 10, spot: true, multi: true, title: "DS-3053 without a notary",
    story: "The father signed the DS-3053 at home and dated it. The mother says that is enough. Today is 12/07/2026.",
    q: "Tap everything missing from the consent.", o: [], c: [613, 617], eq: { 614: 613, 615: 613, 616: 613 },
    docs: ds3053({ s1: 'Luis A Ortega', d1: '11/30/2026', nSig: '', nDate: '', nLoc: '', seal: '', idCopy: '' }),
    why: "Section 4 must be signed in front of a passport authorizing officer or a notary, who completes the notary section with signature, date, location and seal. The signed statement also needs a photocopy of the front and back of the parent's ID. Without them the consent is not valid.", ref: U + 'need-passport/under-16.html' },
  { id: 60, cat: 'info', delay: 8, spot: true, multi: true, title: "Child's name differs on the DS-3053",
    story: "Compare the child's name on the DS-11 with the consent form.",
    q: "Tap the mismatch.", o: [], c: [600],
    docs: [ds11({ last: 'Ortega-Lopez', first: 'Mia', mid: 'Rose', dob: '03/09/2018', sex: 'F', pob: 'Sampletown, ST', a2: 'In Care Of - Carmen Lopez Ortega', p1f: 'Luis Antonio', p1l: 'Ortega', p2f: 'Carmen', p2l: 'Lopez', face: '🙂' }), ds3053({ child: 'ORTEGA, MIA ROSE' })[0]],
    why: "The DS-3053 must list the child's name as it appears on the DS-11 (Ortega-Lopez). A different name on the consent means the specialist cannot match them, and the application is suspended.", ref: U + 'need-passport/under-16.html' },
  { id: 61, cat: 'info', delay: 10, spot: true, multi: true, title: "DS-5525: exigent circumstances",
    story: "A mother cannot get the father's notarized consent and brought a DS-5525. A court order exists, according to question 5. Check the form and what is attached.",
    q: "Tap everything that is incomplete.", o: [], c: [711, 712, 940],
    docs: [ds5525({ q5: 'Yes', q8: '', q9: '' }), { t: 'Attachments · sample', bar: '#8a5a00', paper: '#fffef9', f: [F(940, 'Certified copy of the court order (question 5 is Yes)', '', 12), F(941, 'Applying parent ID photocopy', 'Front and back, one sheet', 12, { e: '🆔' })] }],
    why: "On the DS-5525, question 8 (attempts to contact) and question 9 (the detailed explanation) are the core of the request and must be completed. Because question 5 is Yes, a certified copy of the court order must be submitted too.", ref: U + 'need-passport/under-16.html' },
  { id: 62, cat: 'info', delay: 9, spot: true, multi: true, title: "DS-64 for the lost passport",
    story: "Sam is applying for a replacement and gives you the DS-64. Check the statement before it goes in the packet.",
    q: "Tap every part that is incomplete.", o: [], c: [813, 815, 819],
    docs: ds64({ how: '', datelost: '', sig: '', sigd: '' }),
    why: "The DS-64 must explain in detail how the passport was lost, give the date, and be signed and dated by the applicant. An empty explanation and missing signature delay the case. A blank alternate phone, card section and book number are not a problem.", ref: U + 'have-passport/lost-stolen.html' },
  { id: 63, cat: 'info', delay: 8, spot: true, multi: true, title: "Question 21 says No",
    story: "Nadia put No on question 21 (ever issued a passport). While talking she hands you a valid passport book from her bag.",
    q: "Tap what is wrong on the DS-11.", o: [], c: [72],
    docs: [ds11({ last: 'Karim', first: 'Nadia', mid: 'Leila', dob: '12/02/1993', sex: 'F', pob: 'Dearborn, MI', prev: 'No', page2: true, face: '🙂' }).slice(1)[0], { t: 'On the counter', bar: '#8a5a00', paper: '#fffef9', f: [F(950, 'Customer hands you', 'Valid U.S. passport book, issued 2019', 12, { e: '📘' })] }],
    why: "Question 21 must be Yes, with the name printed on the most recent book and the status completed. The most recent passport should be submitted with the application.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 64, cat: 'info', delay: 8, spot: true, multi: true, title: "Child's mailing address",
    story: "Mother and her 9-year-old Lucia are at the window. The DS-11 is filled in. The parent signature line is blank until the oath.",
    q: "Tap what is missing on page 1.", o: [], c: [11],
    docs: ds11({ last: 'Garcia', first: 'Lucia', mid: 'Maria', dob: '05/04/2017', sex: 'F', pob: 'Austin, TX', a1: '88 Oak Lane', a2: '', p1f: 'Carmen', p1l: 'Soto', p2f: 'Pedro', p2l: 'Garcia', face: '🙂' }),
    why: "If the applicant is a child, address line 2 must show 'In Care Of' with the name of the parent or adult who receives the mail. It is blank here. The parent signature stays blank until the oath.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 65, cat: 'photo', delay: 6, spot: true, multi: true, title: "Stapling the photo",
    story: "The photo was attached by a colleague. The instructions say to use 4 staples vertically in the corners, as close to the outer edges as possible, and not to bend the photo.",
    q: "Tap what is wrong.", o: [], c: [962],
    docs: [{ t: 'Photo check at the window · sample', bar: '#6a3d8f', paper: '#fffef9', f: [F(960, 'Date taken', '2 weeks ago', 4, { e: '🗓️' }), F(961, 'Size', '2 x 2 in', 4, { e: '📏' }), F(962, 'Staples', '1 staple in the middle, photo bent', 4, { e: '📎' }), F(963, 'Background', 'Plain white', 6), F(964, 'Print', 'Glossy photo paper', 6)] }],
    why: "Use 4 staples vertically in the corners, close to the outer edges, and do not bend the photo. One staple in the middle can damage the photo and slow processing.", ref: U + 'how-apply/photos.html' },
  { id: 66, cat: 'svc', delay: 8, spot: true, multi: true, title: "Card selected, flying to Paris",
    story: "The DS-11 has Passport Card selected. The customer mentions the flight.",
    q: "Tap what is wrong.", o: [], c: [0],
    docs: [ds11({ docs: 'U.S. Passport Card', size: '', last: 'Moreau', first: 'Isabel', mid: 'Claire', dob: '10/28/1987', sex: 'F', pob: 'Lyon, France', face: '🙂' })[0], { t: 'Customer says', bar: '#6a3d8f', paper: '#fffef9', f: [F(970, 'Travel', 'Flying to Paris in 2 months', 12, { e: '✈️' })] }],
    why: "The passport card is not valid for international air travel. For a flight she needs the passport book, or both. Fix the selection before the fees are collected.", ref: U + 'how-apply/fees.html' },
  { id: 67, cat: 'info', delay: 7, spot: true, multi: true, title: "Given names too long for the card",
    story: "The customer applies for a passport book and card. Today the data entry clerk keyed the name exactly as written. The card holds at most 24 characters for the first and middle names together.",
    q: "Tap the field that needs a decision.", o: [], c: [3],
    docs: ds11({ docs: 'Both', last: 'Castillo', first: 'Maximiliano', mid: 'Alejandro Fernando', dob: '01/05/1985', pob: 'Miami, FL', face: '🙂' }),
    why: "The card has room for 24 characters across the first and middle names. 'Maximiliano Alejandro Fernando' is 30, so the applicant must shorten the given names (for example by using an initial for the middle name) on item 1.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 68, cat: 'photo', delay: 8, spot: true, multi: true, title: "Photo lineup: first pass",
    story: "Four people handed you photos at the greeter desk today. Look at each one carefully.",
    q: "Tap every photo that must be rejected.", o: [], c: [1, 2, 3],
    docs: [{ t: 'Photos handed to you today · sample', bar: '#6a3d8f', paper: '#fffef9', f: [F(0, 'Photo A', 'Printed last week', 3, { e: mkFace(101, { hairStyle: 'short' }), tall: true }), F(1, 'Photo B', 'Printed last week', 3, { e: mkFace(102, { glasses: 1, hairStyle: 'curly' }), tall: true }), F(2, 'Photo C', 'Printed last week', 3, { e: mkFace(103, { hat: 1 }), tall: true }), F(3, 'Photo D', 'Printed 9 months ago', 3, { e: mkFace(104, { hairStyle: 'long' }), tall: true })] }],
    why: "A is fine. B wears glasses, which are not allowed unless a signed medical statement explains why they cannot be removed. C wears a cap: hats are not allowed (only a religious or medical head covering with a signed statement). D looks fine but was taken 9 months ago, and a photo must be taken less than six months ago.", ref: U + 'how-apply/photos.html' },
  { id: 69, cat: 'photo', delay: 8, spot: true, multi: true, title: "Eyes, expression and angle",
    story: "Another set from the queue. The rule: neutral expression or a natural smile, both eyes open, face the camera directly.",
    q: "Tap every photo that fails.", o: [], c: [0, 2, 3],
    docs: [{ t: 'Photos handed to you today · sample', bar: '#6a3d8f', paper: '#fffef9', f: [F(0, 'Photo A', 'Printed last week', 3, { e: mkFace(111, { closed: 1 }), tall: true }), F(1, 'Photo B', 'Printed last week', 3, { e: mkFace(112, { mouth: 'smile' }), tall: true }), F(2, 'Photo C', 'Printed last week', 3, { e: mkFace(113, { tilt: 12 }), tall: true }), F(3, 'Photo D', 'Printed last week', 3, { e: mkFace(114, { turn: 9, gaze: 2.5 }), tall: true })] }],
    why: "A has the eyes closed. C has the head tilted, and D is turned away from the camera, looking to the side: the person must face the camera directly with full face in view. B shows a natural smile with both eyes open, which is fine.", ref: U + 'how-apply/photos.html' },
  { id: 70, cat: 'photo', delay: 7, spot: true, multi: true, title: "Backgrounds and shadows",
    story: "Check each photo's background and lighting. The background must be plain white or off-white, with no shadows on the face or behind the head.",
    q: "Tap every photo that fails.", o: [], c: [0, 1, 3],
    docs: [{ t: 'Photos handed to you today · sample', bar: '#6a3d8f', paper: '#fffef9', f: [F(0, 'Photo A', 'Printed last week', 3, { e: mkFace(121, { bg: '#7fa6d6' }), tall: true }), F(1, 'Photo B', 'Printed last week', 3, { e: mkFace(122, { shadow: 0.35 }), tall: true }), F(2, 'Photo C', 'Printed last week', 3, { e: mkFace(123, { bg: '#f3f1ea' }), tall: true }), F(3, 'Photo D', 'Printed last week', 3, { e: mkFace(124, { bgShadow: 0.3 }), tall: true })] }],
    why: "A has a blue background. B has a shadow across the face. D has a shadow on the wall behind the head. C has an off-white background and even lighting, which is acceptable.", ref: U + 'how-apply/photos.html' },
  { id: 71, cat: 'photo', delay: 7, spot: true, multi: true, title: "Head size and focus",
    story: "The head must measure from 1 to 1 3/8 inches from the bottom of the chin to the top of the head (about half to two thirds of the photo height), and the photo must be sharp.",
    q: "Tap every photo that fails.", o: [], c: [0, 1, 2],
    docs: [{ t: 'Photos handed to you today · sample', bar: '#6a3d8f', paper: '#fffef9', f: [F(0, 'Photo A', 'Printed last week', 3, { e: mkFace(131, { s: 0.66 }), tall: true }), F(1, 'Photo B', 'Printed last week', 3, { e: mkFace(132, { s: 1.32 }), tall: true }), F(2, 'Photo C', 'Printed last week', 3, { e: mkFace(133, { blur: 1.7 }), tall: true }), F(3, 'Photo D', 'Printed last week', 3, { e: mkFace(134), tall: true })] }],
    why: "A: the head is too small in the frame. B: the head is too large (cropped). C: the photo is blurry. D has the right size and is in focus.", ref: U + 'how-apply/photos.html' },
  { id: 72, cat: 'photo', delay: 9, spot: true, multi: true, title: "Coverings, earbuds and sunglasses",
    story: "A head covering is acceptable only with a signed statement that it is part of recognized, traditional religious attire worn continuously (or a doctor's statement for medical use), and the full face must be visible.",
    q: "Tap every photo that fails.", o: [], c: [1, 2, 3],
    docs: [{ t: 'Photos handed to you today · sample', bar: '#6a3d8f', paper: '#fffef9', f: [F(0, 'Photo A', 'Head covering · signed statement attached', 3, { e: mkFace(141, { cover: 1 }), tall: true }), F(1, 'Photo B', 'Printed last week', 3, { e: mkFace(142, { earbuds: 1 }), tall: true }), F(2, 'Photo C', 'Head covering · no statement', 3, { e: mkFace(143, { cover: 1 }), tall: true }), F(3, 'Photo D', 'Printed last week', 3, { e: mkFace(144, { sun: 1 }), tall: true })] }],
    why: "A is fine: full face visible and the signed statement is attached. B wears earbuds (wireless devices are not allowed). C has a head covering but no signed statement. D wears sunglasses, which are glasses and are not allowed.", ref: U + 'how-apply/photos.html' },
  { id: 73, cat: 'photo', delay: 5, spot: true, multi: true, title: "A clean lineup",
    story: "Four more photos from the queue. Check each carefully. Sometimes all of them are fine.",
    q: "Tap any photo that fails, or submit with nothing flagged if all are fine.", o: [], c: [],
    docs: [{ t: 'Photos handed to you today · sample', bar: '#6a3d8f', paper: '#fffef9', f: [F(0, 'Photo A', 'Printed last week', 3, { e: mkFace(151, { mouth: 'smile' }), tall: true }), F(1, 'Photo B', 'Printed 3 weeks ago', 3, { e: mkFace(152, { hairStyle: 'long' }), tall: true }), F(2, 'Photo C', 'Printed last week', 3, { e: mkFace(153, { hairStyle: 'buzz', bg: '#f3f1ea' }), tall: true }), F(3, 'Photo D', 'Printed 2 months ago', 3, { e: mkFace(154, { hairStyle: 'curly' }), tall: true })] }],
    why: "All four are acceptable: eyes open, facing the camera, neutral or natural smile, plain white or off-white background, no glasses, hats or shadows, correct head size and taken within the last six months. Do not reject good photos.", ref: U + 'how-apply/photos.html' },
  { id: 74, cat: 'pay', delay: 4, title: 'Checkbook at the door',
    story: "Mr. Alvarez waits in line with his checkbook out. A friend told him that passports must be paid with a check or money order.",
    q: "What does the greeter tell him?",
    o: ["At the counter payment is by credit card only, so he should have a card ready", "Say nothing, because the cashier will explain the payment later", "Tell him to buy a money order and come back to the line", "Checks are fine if they are made out to the Department of State"],
    c: [0], why: "Payments at the counter are credit card only. Checks are handled only by the courier / 5-day service area. Telling people at the door saves them a wasted trip and keeps the line moving. Confirm the cards your office accepts with your lead.", ref: U + 'how-apply/fees.html' },
  { id: 75, cat: 'pay', delay: 5, title: 'Cash and a money order',
    story: "A customer reaches the window with $200 in cash and a blank money order. His old paperwork says to pay the Department of State with a money order.",
    q: "What is correct?",
    o: ["The counter takes cards only, so do not start until he has a card", "Accept both, give him change, and start the application", "Take the cash for the execution fee and the money order for the other", "Take the money order for the application fee, but refuse the cash"],
    c: [0], why: "Cash, checks and money orders are no longer accepted at this counter. Older instructions and websites may still mention them, so politely explain the counter's card-only rule before the packet is started.", ref: U + 'how-apply/fees.html' },
  { id: 76, cat: 'pay', delay: 5, title: 'First adult passport book',
    story: "Dana is 34 and applies for her first passport book, routine service, in person.",
    q: "How much does she pay in total?",
    o: ["$165", "$130", "$195", "$225"],
    c: [0], why: "Adult first-time book: $" + FEE.bookAdult + " application fee (Department of State) plus the $" + FEE.exec + " execution fee (acceptance facility) = $" + (FEE.bookAdult + FEE.exec) + ". Two payments, both by credit card at this counter.", ref: U + 'how-apply/fees.html' },
  { id: 77, cat: 'pay', delay: 5, title: 'Adult passport card only',
    story: "Marcus is 41, applies for his first passport card, routine service, in person.",
    q: "How much does he pay in total?",
    o: ["$65", "$30", "$130", "$165"],
    c: [0], why: "Adult passport card: $" + FEE.cardAdult + " application fee plus the $" + FEE.exec + " execution fee = $" + (FEE.cardAdult + FEE.exec) + ". Remember the card is not valid for international air travel.", ref: U + 'how-apply/fees.html' },
  { id: 78, cat: 'pay', delay: 6, title: 'Book and card together',
    story: "Priya, 29, asks for both a passport book and a passport card on her first application, routine service.",
    q: "How much does she pay in total?",
    o: ["$195", "$160", "$165", "$230"],
    c: [0], why: "Adult book $" + FEE.bookAdult + " + adult card $" + FEE.cardAdult + " = $" + (FEE.bookAdult + FEE.cardAdult) + " in application fees, plus the single $" + FEE.exec + " execution fee = $" + (FEE.bookAdult + FEE.cardAdult + FEE.exec) + ". The execution fee is charged once per application, not once per document.", ref: U + 'how-apply/fees.html' },
  { id: 79, cat: 'pay', delay: 5, title: 'A ten-year-old needs a book',
    story: "Mom applies for her 10-year-old, first passport book, routine service.",
    q: "What is the total for the child's application?",
    o: ["$135", "$165", "$130", "$100"],
    c: [0], why: "Applicants under 16 pay the lower application fee: $" + FEE.bookMinor + " for the book plus the $" + FEE.exec + " execution fee = $" + (FEE.bookMinor + FEE.exec) + ".", ref: U + 'how-apply/fees.html' },
  { id: 80, cat: 'pay', delay: 5, title: 'A 15-year-old passport card',
    story: "A father applies for a passport card for his 15-year-old (no book), routine service.",
    q: "What is the total?",
    o: ["$50", "$65", "$30", "$15"],
    c: [0], why: "Minor (under 16) passport card: $" + FEE.cardMinor + " application fee plus the $" + FEE.exec + " execution fee = $" + (FEE.cardMinor + FEE.exec) + ".", ref: U + 'how-apply/fees.html' },
  { id: 81, cat: 'pay', delay: 6, title: 'Adult book with expedite',
    story: "Carlos, 38, applies for a first adult passport book and chooses the optional expedite service because he wants it sooner. His trip is two months away.",
    q: "How much does he pay in total?",
    o: ["$225", "$255", "$165", "$190"],
    c: [0], why: "$" + FEE.bookAdult + " application + $" + FEE.expedite + " expedite + $" + FEE.exec + " execution = $" + (FEE.bookAdult + FEE.expedite + FEE.exec) + ". Expedite is the customer's choice, never added by default.", ref: U + 'how-apply/fees.html' },
  { id: 82, cat: 'pay', delay: 6, title: 'Time to renew?',
    story: "Helen holds an adult passport issued 6 years ago in her current name, undamaged. She asks what she would pay to renew at your counter.",
    q: "What do you tell her?",
    o: ["She may qualify for a $130 DS-82 renewal with no execution fee", "$165, the same as a first passport, with both fees", "$35 only, because the execution fee is all she pays now", "$100 at the counter, which is the renewal rate for adults"],
    c: [0], why: "An eligible adult renewal pays the $" + FEE.bookAdult + " application fee only. There is no execution fee because no in-person acceptance is needed. Check eligibility first (issued in the last 15 years, at age 16 or older, in her current name or with a legal name change document).", ref: U + 'how-apply/fees.html' },
  { id: 83, cat: 'pay', delay: 4, title: 'Is the commemorative design extra?',
    story: "Maria asks if the 250th anniversary commemorative design costs more than the regular design on her first adult book.",
    q: "What is her total?",
    o: ["$165, same as a standard book; availability is not guaranteed", "$165 plus an extra design fee for the commemorative cover", "$225, because the commemorative design is always expedited", "$130, with no execution fee for the special design"],
    c: [0], why: "Per the State Department's Passport 250 information, the commemorative book follows the standard fee schedule: $" + (FEE.bookAdult + FEE.exec) + " for a first adult book. It is not a reason to expedite, and if supplies run out she receives the standard design. Confirm the current wording on the Passport 250 page.", ref: 'https://travel.state.gov/en/passports/apply/help/security-design/passport-250.html' },
  { id: 84, cat: 'pay', delay: 6, title: 'Turned 16 last month',
    story: "Sofia turned 16 last month. She wants her first passport book, routine service, and her mother brings her in.",
    q: "Which application fee applies?",
    o: ["The adult fee, $130 plus $35 execution, = $165", "The minor fee, $100, since she is not yet an adult", "$30, she only needs a card", "No fee for teenagers"],
    c: [0], why: "The lower application fee is for applicants under 16. Once the applicant is 16 or older, the adult fee applies: $" + FEE.bookAdult + " + $" + FEE.exec + " = $" + (FEE.bookAdult + FEE.exec) + ". Age is based on the date of application.", ref: U + 'how-apply/fees.html' },
  { id: 85, cat: 'pay', delay: 5, title: 'Name change after 5 months',
    story: "Jordan's passport was issued five months ago. Last month she married and changed her name, and she asks whether she will be charged the full price again.",
    q: "What do you tell her?",
    o: ["A DS-5504 with no application fee, sending the certificate and her passport", "She pays the full $165 again, as with any new passport application", "She must wait until the passport expires before changing her name", "The marriage certificate alone is enough, so nothing needs to be mailed"],
    c: [0], why: "A passport issued less than one year ago can be updated for a legal name change with form DS-5504 at no application fee. She sends in the passport, the original or certified marriage certificate and a new photo. Verify the eligibility rules on the DS-5504 page.", ref: U + 'have-passport.html' },
  { id: 86, cat: 'pay', delay: 7, spot: true, multi: true, title: "Cashier: the receipt",
    story: "An adult first-time book applicant, routine service, no expedite requested, is ready to pay. Review the receipt before charging the card.",
    q: "Tap the lines that are wrong.", o: [], c: [2, 3, 4],
    docs: [{ t: "Customer request", bar: "#6a3d8f", f: [{ i: 0, k: "Applicant", v: "Adult, age 34 · passport book" }, { i: 1, k: "Service", v: "Routine · no expedite requested" }] },
      { t: "Receipt · mock", bar: "#8a5a00", f: [{ i: 5, k: "Application fee (Dept. of State)", v: "$130" }, { i: 2, k: "Expedite fee", v: "$60" }, { i: 3, k: "Payment method", v: "Personal check" }, { i: 4, k: "Total", v: "$225" }, { i: 6, k: "Execution fee (facility)", v: "$35" }] }],
    why: "No expedite was requested, so the $60 line should not be there. The counter takes credit cards only, so a personal check is not an allowed payment method. With no expedite the total is $130 + $35 = $165, not $225.", ref: U + 'how-apply/fees.html' },
  { id: 87, cat: 'pay', delay: 7, spot: true, multi: true, title: "Cashier: family of three",
    story: "A mother applies for herself, a 9-year-old son (book) and a 14-year-old daughter (card only), all routine. Check the worksheet.",
    q: "Tap the lines that are wrong.", o: [], c: [1, 3, 4],
    docs: [{ t: "Family fee worksheet · mock", bar: "#8a5a00", f: [{ i: 0, k: "Mother · adult book", v: "$130 + $35 = $165" }, { i: 1, k: "Son, age 9 · book", v: "$130 + $35 = $165" }, { i: 2, k: "Daughter, age 14 · card", v: "$15 + $35 = $50" }, { i: 3, k: "Payment accepted", v: "Cash or money order" }, { i: 4, k: "Grand total", v: "$380" }] }],
    why: "A 9-year-old pays the minor book fee: $100 + $35 = $135, not $165. The counter takes credit cards only, not cash or money orders. The correct grand total is $165 + $135 + $50 = $350.", ref: U + 'how-apply/fees.html' },
  { id: 88, cat: 'pay', delay: 6, title: 'Fast return delivery',
    story: "Nora, 30, applies for a first adult passport book, routine processing, and asks to add the 1-3 day delivery so the finished passport comes back faster.",
    q: "How much does she pay in total?",
    o: ["$191.87", "$165", "$225", "$251.87"],
    c: [0], why: "1-3 day delivery is an optional $" + FEE.delivery.toFixed(2) + " charge for the return trip only. It does not speed up processing. $" + FEE.bookAdult + " + $" + FEE.exec + " + $" + FEE.delivery.toFixed(2) + " = $" + (FEE.bookAdult + FEE.exec + FEE.delivery).toFixed(2) + ".", ref: U + 'how-apply/fees.html' },
  { id: 89, cat: 'pay', delay: 7, title: 'Expedite plus 1-3 day delivery',
    story: "Victor, 45, needs his first adult passport book sooner. He chooses expedite service and the 1-3 day delivery, and he pays by credit card.",
    q: "How much does he pay in total?",
    o: ["$251.87", "$191.87", "$225", "$277.87"],
    c: [0], why: "$" + FEE.bookAdult + " application + $" + FEE.expedite + " expedite + $" + FEE.exec + " execution + $" + FEE.delivery.toFixed(2) + " delivery = $" + (FEE.bookAdult + FEE.expedite + FEE.exec + FEE.delivery).toFixed(2) + ". Expedite shortens processing and delivery shortens the return shipping: they are separate options, and both are the customer's choice.", ref: U + 'how-apply/fees.html' },
  { id: 90, cat: 'chk', delay: 6, spot: true, multi: true, title: "Check with no date",
    story: "A 5-day service packet arrives with this check. Today is December 8, 2026. Review it against the check rules.",
    q: "Tap every problem that stops you from accepting this check, or submit with nothing flagged if it can be accepted.", o: [], c: [903],
    docs: [chk({ b: 900, date: '' })],
    why: "An undated check is not acceptable. Under the courier SOP, if no date is written or pre-written on the payment, process that payment as zero.", ref: U + 'how-apply/fees.html' },
  { id: 91, cat: 'chk', delay: 4, spot: true, multi: true, title: "No applicant name on the check",
    story: "Another check in the 5-day tray. Today is December 8, 2026.",
    q: "Tap every problem that stops you from accepting this check, or submit with nothing flagged if it can be accepted.", o: [], c: [],
    docs: [chk({ b: 910, memo: '', date: 'Nov 20, 2026' })],
    why: "A missing applicant name on the check can be accepted. The specialist must write the applicant's name on it. Do not send it back for that alone.", ref: U + 'how-apply/fees.html' },
  { id: 92, cat: 'chk', delay: 4, spot: true, multi: true, title: "No address on the check",
    story: "The next check in the tray. Today is December 8, 2026.",
    q: "Tap every problem that stops you from accepting this check, or submit with nothing flagged if it can be accepted.", o: [], c: [],
    docs: [chk({ b: 920, addr: '', date: 'Dec 1, 2026' })],
    why: "A check with no address can be accepted. The specialist must write the address on it. It is not a reason to return the packet.", ref: U + 'how-apply/fees.html' },
  { id: 93, cat: 'chk', delay: 6, spot: true, multi: true, title: "Forward-dated check",
    story: "This check arrived today, December 8, 2026.",
    q: "Tap every problem that stops you from accepting this check, or submit with nothing flagged if it can be accepted.", o: [], c: [933],
    docs: [chk({ b: 930, date: 'Dec 22, 2026' })],
    why: "Post-dated checks are not acceptable under the courier SOP. The date is after today's date. Payments need a current date, or a date up to 180 days back.", ref: U + 'how-apply/fees.html' },
  { id: 94, cat: 'chk', delay: 5, spot: true, multi: true, title: "Backdated, but within 180 days",
    story: "A check from the 5-day tray. Today is December 8, 2026.",
    q: "Tap every problem that stops you from accepting this check, or submit with nothing flagged if it can be accepted.", o: [], c: [],
    docs: [chk({ b: 940, date: 'Oct 2, 2026' })],
    why: "A backdated check can be accepted up to 180 days after its date. October 2 is only 67 days before December 8, so it is acceptable.", ref: U + 'how-apply/fees.html' },
  { id: 95, cat: 'chk', delay: 6, spot: true, multi: true, title: "Backdated too far",
    story: "A check from the 5-day tray. Today is December 8, 2026.",
    q: "Tap every problem that stops you from accepting this check, or submit with nothing flagged if it can be accepted.", o: [], c: [953],
    docs: [chk({ b: 950, date: 'Jun 10, 2026' })],
    why: "Backdated checks can be accepted only up to 180 days. June 10 to December 8 is 181 days, one day past the limit, so it cannot be accepted. A check dated June 11 would be exactly 180 days old and acceptable.", ref: U + 'how-apply/fees.html' },
  { id: 96, cat: 'chk', delay: 7, spot: true, multi: true, title: "Words and numbers do not match",
    story: "Today is December 8, 2026.",
    q: "Tap every problem that stops you from accepting this check, or submit with nothing flagged if it can be accepted.", o: [], c: [965], eq: { 966: 965 },
    docs: [chk({ b: 960, date: 'Dec 3, 2026', num: '130.00', words: 'One hundred thirty-five and 00/100' })],
    why: "The numerical figure and the written amount must agree (courier SOP), so a check where they differ is not acceptable. Here the numbers say $130.00 but the words say one hundred thirty-five. Tap either amount line as the problem.", ref: U + 'how-apply/fees.html' },
  { id: 97, cat: 'chk', delay: 7, spot: true, multi: true, title: "Forward-dated, with blanks",
    story: "A packet from the courier tray. Today is December 8, 2026.",
    q: "Tap every problem that stops you from accepting this check, or submit with nothing flagged if it can be accepted.", o: [], c: [973],
    docs: [chk({ b: 970, date: 'Dec 28, 2026', addr: '', memo: '' })],
    why: "It is forward-dated, so it is not acceptable. The missing address and missing applicant name alone would be acceptable (the specialist writes them), so they are not reasons to reject. Do not flag those.", ref: U + 'how-apply/fees.html' },
  { id: 98, cat: 'chk', delay: 6, title: "Which checks go back?",
    story: "Four checks are in the 5-day tray today, December 8, 2026. A: no date. B: no applicant name and no address. C: dated Aug 12, 2026. D: dated Dec 20, 2026.",
    q: "Which checks can you accept?",
    o: ["Only B and C", "A and B", "All four, the specialist will fix them", "Only C and D"],
    c: [0], why: "A has no date, so it cannot be accepted. D is forward-dated, so it cannot be accepted. B can be accepted: the specialist writes the missing name and address. C is backdated 118 days, within the 180-day limit, so it can be accepted.", ref: U + 'how-apply/fees.html' },
  { id: 99, cat: 'chk', delay: 5, title: "Cashier or courier, who takes the check?",
    story: "A customer at the counter hands the cashier a personal check for the application fee.",
    q: "What happens?",
    o: ["The cashier asks for a card; checks go only through the courier area", "The cashier accepts it and lets the courier review it later", "The cashier accepts it if it is dated today and signed", "The cashier writes in the missing date and accepts it"],
    c: [0], why: "At the counter payments are by credit card only. Check review is the courier / 5-day service area's job, and a cashier never fills in or fixes a missing date.", ref: U + 'how-apply/fees.html' },
  { id: 123, cat: 'chk', delay: 6, spot: true, multi: true, title: "Backdated 171 days",
    story: "A check in the 5-day tray. Today is December 8, 2026.",
    q: "Tap every problem that stops you from accepting this check, or submit with nothing flagged if it can be accepted.", o: [], c: [],
    docs: [chk({ b: 1230, date: 'Jun 20, 2026' })],
    why: "June 20 is 171 days before December 8, inside the 180-day limit, so the check can be accepted. Count the days, do not guess from the month.", ref: U + 'how-apply/fees.html' },
  { id: 124, cat: 'chk', delay: 6, spot: true, multi: true, title: "Backdated 190 days",
    story: "A check in the 5-day tray. Today is December 8, 2026.",
    q: "Tap every problem that stops you from accepting this check, or submit with nothing flagged if it can be accepted.", o: [], c: [1243],
    docs: [chk({ b: 1240, date: 'Jun 1, 2026' })],
    why: "June 1 is 190 days before December 8, past the 180-day limit, so it cannot be accepted. The check is stale-dated.", ref: U + 'how-apply/fees.html' },
  { id: 125, cat: 'chk', delay: 6, spot: true, multi: true, title: "Dated today, name and address missing",
    story: "The payer line is blank and there is no printed address. Today is December 8, 2026.",
    q: "Tap every problem that stops you from accepting this check, or submit with nothing flagged if it can be accepted.", o: [], c: [],
    docs: [chk({ b: 1250, date: 'Dec 8, 2026', payer: '', addr: '', memo: '' })],
    why: "The date is today, so it is fine. A missing applicant name or address does not stop acceptance: the specialist writes them in. Only a missing date, a forward date, an old date (over 180 days) or numbers and words that disagree stop it.", ref: U + 'how-apply/fees.html' },
  { id: 126, cat: 'chk', delay: 6, spot: true, multi: true, title: "Dated tomorrow",
    story: "A check in the 5-day tray. Today is December 8, 2026.",
    q: "Tap every problem that stops you from accepting this check, or submit with nothing flagged if it can be accepted.", o: [], c: [1263],
    docs: [chk({ b: 1260, date: 'Dec 9, 2026' })],
    why: "Even one day ahead is forward-dated. A forward-dated check cannot be accepted, because the bank would not honor it yet.", ref: U + 'how-apply/fees.html' },
  { id: 127, cat: 'chk', delay: 6, spot: true, multi: true, title: "A child's package, amount matches",
    story: "A 9-year-old's book and card with 5-day service. The State check should be $175 ($100 + $15 + $60 expedite). Today is December 8, 2026.",
    q: "Tap every problem that stops you from accepting this check, or submit with nothing flagged if it can be accepted.", o: [], c: [],
    docs: [chk({ b: 1270, date: 'Dec 4, 2026', num: '175.00', words: 'One hundred seventy-five and 00/100', memo: 'Leo Rivera, passport' })],
    why: "The numbers and words agree ($175.00 and one hundred seventy-five), the date is 4 days old, and the payee is the Department of State. It can be accepted.", ref: U + 'how-apply/fees.html' },
  { id: 128, cat: 'chk', delay: 6, spot: true, multi: true, title: "A tricky amount",
    story: "A check for the same child package. Today is December 8, 2026.",
    q: "Tap every problem that stops you from accepting this check, or submit with nothing flagged if it can be accepted.", o: [], c: [1285], eq: { 1286: 1285 },
    docs: [chk({ b: 1280, date: 'Dec 4, 2026', num: '175.00', words: 'One hundred fifty-seven and 00/100' })],
    why: "The figure says $175.00 but the words say one hundred fifty-seven. Digits and words must agree, so it cannot be accepted. Tap either amount line.", ref: U + 'how-apply/fees.html' },
  { id: 129, cat: 'chk', delay: 6, spot: true, multi: true, title: "No date, no name",
    story: "The check has two blanks. Today is December 8, 2026.",
    q: "Tap every problem that stops you from accepting this check, or submit with nothing flagged if it can be accepted.", o: [], c: [1293],
    docs: [chk({ b: 1290, date: '', payer: '', memo: '' })],
    why: "Only the missing date matters. The missing name can be written in by the specialist, but a check with no date cannot be accepted and is processed as zero.", ref: U + 'how-apply/fees.html' },
  { id: 130, cat: 'chk', delay: 6, spot: true, multi: true, title: "Old date and no address",
    story: "Two things look wrong at a glance. Today is December 8, 2026.",
    q: "Tap every problem that stops you from accepting this check, or submit with nothing flagged if it can be accepted.", o: [], c: [1303],
    docs: [chk({ b: 1300, date: 'May 20, 2026', addr: '' })],
    why: "May 20 is 202 days old, so the check cannot be accepted. The missing address on its own would not have stopped it.", ref: U + 'how-apply/fees.html' },
  { id: 131, cat: 'chk', delay: 6, spot: true, multi: true, title: "Forward-dated and the words differ",
    story: "The check has two problems. Today is December 8, 2026.",
    q: "Tap every problem that stops you from accepting this check, or submit with nothing flagged if it can be accepted.", o: [], c: [1313, 1315], eq: { 1316: 1315 },
    docs: [chk({ b: 1310, date: 'Dec 15, 2026', num: '130.00', words: 'One hundred thirty-five and 00/100' })],
    why: "Both are blocking: the date is a week ahead, and the numbers and words disagree. Either one alone means the check cannot be accepted.", ref: U + 'how-apply/fees.html' },
  { id: 132, cat: 'chk', delay: 6, title: "The specialist writes it in",
    story: "A check has no applicant name and no address, but the date and amounts are fine.",
    q: "What happens?",
    o: ["It can be accepted; the specialist writes in the name and address", "It is returned to the courier because of the two blank fields", "The cashier writes in the name and address before it is accepted", "The courier phones the customer to fix both fields first"],
    c: [0], why: "Missing applicant name and missing address do not stop acceptance. The specialist writes them in, not the cashier and not the courier.", ref: U + 'how-apply/fees.html' },
  { id: 133, cat: 'chk', delay: 6, title: "Count the 180 days",
    story: "Today is December 8, 2026. Four checks are dated Jun 20, Jun 5, Aug 30 and Dec 1, 2026, and none has other problems.",
    q: "Which can be accepted?",
    o: ["Only Dec 1", "Jun 20, Aug 30 and Dec 1", "All four", "Jun 5 and Jun 20"],
    c: [1], why: "Jun 20 is 171 days, Aug 30 is 100 days and Dec 1 is 7 days old, so all three can be accepted. Jun 5 is 186 days old, past the 180-day limit.", ref: U + 'how-apply/fees.html' },
  { id: 134, cat: 'chk', delay: 6, title: "Three checks, how many accepted?",
    story: "Today is December 8, 2026. A: dated Dec 8, no payer name. B: dated Dec 15, all correct. C: dated Dec 2, numbers $130.00, words one hundred three.",
    q: "How many of these checks can be accepted?",
    o: ["None", "One: only A", "Two: A and C", "All three"],
    c: [1], why: "A is accepted, because a missing name can be written in. B is forward-dated and C has numbers and words that disagree. Only A passes.", ref: U + 'how-apply/fees.html' },
  { id: 135, cat: 'chk', delay: 6, title: "A check that cannot be accepted",
    story: "A courier package has a check with no date. The rest of the application is complete.",
    q: "What do you do with the payment?",
    o: ["Process the payment as zero, since no date is written", "Write today's date on the check so that it can be accepted", "Accept it, and let the cashier add the date later", "Hold the whole package for a week until the customer calls"],
    c: [0], why: "Nobody writes a date in. If no date is written or pre-written on the payment, process that payment as zero (courier SOP). Never fill in a date for the customer.", ref: U + 'how-apply/fees.html' },
  { id: 100, cat: 'cour', delay: 6, title: "Name on the manifest, not in the package",
    story: "You open a courier package and tick each name against the manifest. One applicant is listed on the manifest, but the application is not physically in the package.",
    q: "What do you do?",
    o: ["Notify the TL, who has you complete the discrepancy form", "Return the whole package to the courier", "Process the rest and ignore the missing one", "Write the missing name on another application"],
    c: [0], why: "If an application is listed on the manifest but is not in the package, notify the TL. Do not guess or skip it.", ref: U },
  { id: 101, cat: 'cour', delay: 6, title: "A thirteenth application",
    story: "The courier package holds 13 applications. The manifest also lists 13.",
    q: "What is correct?",
    o: ["Notify the TL, since a package holds at most 12 applications", "Process all 13 because the manifest matches", "Send the 13th back to the courier", "Hold the 13th until the next day"],
    c: [0], why: "A package holds up to 12 applications. If more than that are submitted, notify the TL, who then has you fill out the form with the courier company, date received, courier employee name, your employee number and a comment such as which applicant was in the package but not on the manifest.", ref: U },
  { id: 102, cat: 'cour', delay: 5, title: "A second manifest inside the package",
    story: "You remove the manifest from the outside of the package. Inside, you find another manifest.",
    q: "What do you do?",
    o: ["Place it behind the first manifest and file both together", "Throw the second one away, because the first one is enough", "Keep the second one at your desk until the end of the day", "Fill in the second one and discard the first manifest"],
    c: [0], why: "Remove the manifest from the outside of the package and set it aside to be filed. If there is a second (or additional) manifest inside, place it in the back of the first manifest.", ref: U },
  { id: 103, cat: 'cour', delay: 6, title: "Handwritten application",
    story: "A courier company submits an application that was filled out by hand. A second paper is stapled to it.",
    q: "What do you do?",
    o: ["Process the handwritten original, scanning the 2D barcode on its copy", "Process both papers as two separate applications in the system", "Reject it, because handwritten applications are not allowed from couriers", "Process the typed copy and discard the handwritten original"],
    c: [0], why: "Review the application to make sure you are processing the original and not a copy. Some courier applications are completed by hand: a 2D bar-coded copy should accompany the handwritten one, and you scan its 2D barcode.", ref: U },
  { id: 104, cat: 'cour', delay: 7, spot: true, multi: true, title: "Application prep",
    story: "You are preparing a 5-day courier application before processing it.",
    q: "Tap every step that was done wrong.", o: [], c: [1, 3],
    docs: [{ t: "Prepared application · checklist", bar: "#2c6e49", f: [{ i: 0, k: "Application barcode", v: "In the rectangle, top right corner" }, { i: 1, k: "'5 days' written", v: "Lower right corner" }, { i: 2, k: "Courier number", v: "Written in an empty section on the right side" }, { i: 3, k: "Staples at the top right", v: "Left in place" }, { i: 4, k: "Barcode/locator number", v: "Written on the check" }] }],
    why: "Write '5 days' in the upper left corner of the application, not the lower right. Remove any staples located at the top right side. The barcode goes in the rectangle at the top right, the courier number goes in an empty section on the right, and the barcode/locator number is written on the check.", ref: U },
  { id: 105, cat: 'cour', delay: 6, title: "Which delivery type?",
    story: "In TDIS you reach the Delivery Type selection. The applicant did not pay a postal fee.",
    q: "What do you select?",
    o: ["Priority Mail", "USPS Express Mail", "Counter pickup", "Leave it blank"],
    c: [0], why: "Select USPS Express Mail when the postal fee was paid. If the applicant is not paying the postal fee, select Priority Mail.", ref: U },
  { id: 106, cat: 'cour', delay: 5, title: "After you click Accept",
    story: "You finish a 5-day courier application in TDIS and click Accept.",
    q: "How many receipts print, and where do they go?",
    o: ["Three receipts: customer, acceptance and cashier, clipped on the payment side", "No receipts, because 5-day courier work does not print receipts", "Four receipts, all stapled to the courier's envelope", "One receipt, kept inside the application for the specialist"],
    c: [0], why: "Accept gives three receipts: customer copy, acceptance and cashier copy. The customer and cashier copies are paper-clipped on the same side as your payment.", ref: U },
  { id: 107, cat: 'cour', delay: 6, title: "Batching 5-day work",
    story: "You have 30 completed 5-day courier applications ready to batch.",
    q: "What is correct?",
    o: ["No more than 25 per batch, purple or white with a Courier tab and cover sheet", "Put all 30 into one purple batch with a Courier tab", "Use a yellow batch for all of them, with the cover sheet on top", "Mix them into the counter batch to save time"],
    c: [0], why: "Batch 5-day courier work with no more than 25 applications per batch, in a purple or white batch with a Courier tab, with the cover sheet on top. Yellow batches are for Congressional courier. Then log the batch number, application number and time sent to the cashier office on the Courier Tracker.", ref: U },
  { id: 108, cat: 'cour', delay: 7, title: "Wednesday's Congressional courier",
    story: "You are processing Congressional courier applications on a Wednesday.",
    q: "Which setup is correct?",
    o: ["Counter Accept, ticket 0000, Will Call Tuesday 2:00pm, Courier selected, no '5 days'", "Counter Accept, ticket 1234, Will Call Wednesday 2:00pm, Courier selected", "Mail Open, Priority Mail, Will Call Thursday, with the courier number written", "Same as 5-day courier, with '5 days' written in the upper left"],
    c: [0], why: "Congressional courier arrives Tuesday and Thursday and is in a yellow batch. Use Counter Accept, ticket number 0000, Will Call Tuesday when processing on Wednesday (Thursday when processing on Friday), time stays 2:00pm, and select Courier. Do not write '5 days' or the courier number. You receive four receipts.", ref: U },
  { id: 109, cat: 'cour', delay: 4, title: "Where do the envelopes go?",
    story: "You have emptied the courier packages. The envelopes carry applicants' names and addresses, and you have a pile of acceptance receipts.",
    q: "What do you do with them?",
    o: ["Shred the PII envelopes and acceptance receipts in the shred box under your workstation", "Throw them in the regular trash at the end of the shift", "File them with the manifests in the cabinet for future reference", "Send them to the cashier office with the courier tracker"],
    c: [0], why: "Shred all envelopes with PII and all acceptance receipts in the shred box under your workstation. Manifests are the ones that are filed.", ref: U },
  { id: 110, cat: 'cour', delay: 6, title: "A suspense application in the package",
    story: "A courier package contains a suspense application. Suspense items are usually listed at the bottom of the application.",
    q: "What do you do?",
    o: ["Pull it from the suspense cabinet, match the document, and let the TL batch it", "Process it like a normal application, since the file is complete", "Return it to the courier, who will resubmit it later", "Hand it to the cashier to match against the payment"],
    c: [0], why: "When a suspense application arrives, retrieve the application from the courier suspense cabinet and match the document with it. Once all are collected, the TL batches them and forwards them to the courier suspense team on the adjudication side.", ref: U },
  { id: 111, cat: 'cour', delay: 5, title: "Courier sign-in window",
    story: "Courier packages are taken in at Window 20. You check each one against the manifest.",
    q: "Which is correct?",
    o: ["Collect from 7:30am to 9:00am, check the signature, initial the count, file the manifest", "Take packages any time, and sign the manifest yourself afterwards", "Throw the manifest away once the package has been opened", "Let the courier initial the manifest for you before leaving"],
    c: [0], why: "All 5-day courier work is collected daily from 7:30am to 9:00am. The authorized courier signs each package on the manifest, the employee initials it to show the package was verified against the total number of applications, and all manifests are filed in the cabinet for future reference.", ref: U },
  { id: 112, cat: 'cour', delay: 4, title: "Where is courier intake?",
    story: "A courier driver walks into the lobby with two packages of applications and asks where to drop them off.",
    q: "Where do you send the driver?",
    o: ["Window 20, where courier intake is accepted", "The cashier office, which opens the packages", "The greeter at check-in", "Any open window, the next agent takes them"],
    c: [0], why: "Courier intake is accepted at Window 20. Packages are not dropped at random windows or with the greeter, because each one has to be checked against its manifest and signed for.", ref: U },
  { id: 113, cat: 'cour', delay: 6, title: "Child book and card, 5-day",
    story: "A courier package contains an application for a 10-year-old who wants both a passport book and a passport card. The service is 5-day (expedited), no 1-3 day delivery.",
    q: "What is the total owed, execution fee included?",
    o: ["$210", "$175", "$115", "$245"],
    c: [0], why: "Under 16, book and card together: $" + (FEE.bookMinor + FEE.cardMinor) + " application fee, plus $" + FEE.expedite + " expedite for 5-day service, plus the $" + FEE.exec + " execution fee = $" + (FEE.bookMinor + FEE.cardMinor + FEE.expedite + FEE.exec) + ". It is one application with both boxes checked.", ref: U + 'how-apply/fees.html' },
  { id: 114, cat: 'cour', delay: 7, title: "Which payment goes where?",
    story: "The same 10-year-old's package needs a book and a card with 5-day service. The parent asks how the money is split.",
    q: "What is the amount for the payment to the Department of State, and what is paid separately?",
    o: ["$175 to the Department of State, and the $35 execution fee separately to the facility", "$210 to the Department of State, with nothing paid separately", "$145 to the Department of State, and $65 to the facility", "$115 to the Department of State, and $95 to the facility"],
    c: [0], why: "The State Department payment is the application fee plus the expedite fee: $" + (FEE.bookMinor + FEE.cardMinor + FEE.expedite) + ". The $" + FEE.exec + " execution fee is a separate payment to the acceptance facility and is never combined with the State payment.", ref: U + 'how-apply/fees.html' },
  { id: 115, cat: 'cour', delay: 6, title: "Adult book and card, 5-day",
    story: "A 34-year-old applying for the first time wants a book and a card with 5-day service.",
    q: "What is the total owed, execution fee included?",
    o: ["$255", "$290", "$160", "$220"],
    c: [0], why: "Adult book and card: $" + (FEE.bookAdult + FEE.cardAdult) + " application fee, $" + FEE.expedite + " expedite and $" + FEE.exec + " execution = $" + (FEE.bookAdult + FEE.cardAdult + FEE.expedite + FEE.exec) + ".", ref: U + 'how-apply/fees.html' },
  { id: 116, cat: 'cour', delay: 6, title: "Child book with 1-3 day delivery",
    story: "A 7-year-old's package is for a passport book only, 5-day service, and the parent also paid for the 1-3 day delivery.",
    q: "What is the total owed, execution fee included?",
    o: ["$221.87", "$247.87", "$195", "$160"],
    c: [0], why: "$" + FEE.bookMinor + " minor book fee + $" + FEE.expedite + " expedite + $" + FEE.delivery.toFixed(2) + " delivery + $" + FEE.exec + " execution = $" + (FEE.bookMinor + FEE.expedite + FEE.delivery + FEE.exec).toFixed(2) + ". The delivery fee is only for the return shipping.", ref: U + 'how-apply/fees.html' },
  { id: 117, cat: 'cour', delay: 6, title: "Turned 16 last month, 5-day",
    story: "A package holds a first passport book application for a girl who turned 16 last month. Service is 5-day.",
    q: "Which fee applies and what is the total?",
    o: ["Minor fee: $100 + $60 + $35 = $195", "Adult fee: $130 + $60 + $35 = $225", "Adult fee with no execution fee: $190", "Adult fee: $130 + $35 = $165, 5-day is free"],
    c: [1], why: "From age 16 the adult application fee applies: $" + FEE.bookAdult + " + $" + FEE.expedite + " expedite + $" + FEE.exec + " execution = $" + (FEE.bookAdult + FEE.expedite + FEE.exec) + ". Age is based on the date of application.", ref: U + 'how-apply/fees.html' },
  { id: 118, cat: 'cour', delay: 6, title: "Adult renewal in a courier package",
    story: "A DS-82 renewal for an adult book and card arrives in a 5-day package.",
    q: "What is the total owed?",
    o: ["$220, with no execution fee", "$255, with the $35 execution fee", "$160, with no expedite fee", "$190, with the card fee left out"],
    c: [0], why: "A DS-82 renewal has no execution fee because no in-person acceptance is needed: $" + (FEE.bookAdult + FEE.cardAdult) + " + $" + FEE.expedite + " expedite = $" + (FEE.bookAdult + FEE.cardAdult + FEE.expedite) + ".", ref: U + 'how-apply/fees.html' },
  { id: 119, cat: 'cour', delay: 7, spot: true, multi: true, title: "Fee worksheet: child book and card",
    story: "A 12-year-old's 5-day package asks for a book and a card. Review the worksheet the courier attached.",
    q: "Tap every line that is wrong.", o: [], c: [0, 4],
    docs: [{ t: "Courier fee worksheet · mock", bar: "#8a5a00", f: [{ i: 0, k: "Book (age 12)", v: "$130" }, { i: 1, k: "Card (age 12)", v: "$15" }, { i: 2, k: "Expedite (5-day)", v: "$60" }, { i: 3, k: "Execution fee (separate payment)", v: "$35" }, { i: 4, k: "Total", v: "$240" }] }],
    why: "A 12-year-old pays the minor book fee, $100, not $130. The correct total is $100 + $15 + $60 + $35 = $210, not $240.", ref: U + 'how-apply/fees.html' },
  { id: 120, cat: 'cour', delay: 7, spot: true, multi: true, title: "State check amount for a child's package",
    story: "A 9-year-old's package asks for a book and a card, 5-day service, no 1-3 day delivery. The manifest lists the State payment of $175. Check what the courier attached.",
    q: "Tap every line that is wrong.", o: [], c: [1],
    docs: [{ t: "Package summary · mock", bar: "#2c6e49", f: [{ i: 0, k: "Applicant age", v: "9" }, { i: 1, k: "Check amount (numbers)", v: "$210" }, { i: 2, k: "Requested", v: "Book and card, 5-day" }, { i: 3, k: "Execution fee", v: "Paid separately" }] }],
    why: "The check to the Department of State should be $175 ($100 + $15 + $60 expedite). $210 includes the $35 execution fee, which is a separate payment and must not be combined with the State check.", ref: U + 'how-apply/fees.html' },
  { id: 121, cat: 'cour', delay: 5, title: "Book and card: one application or two?",
    story: "A courier submits one DS-11 for a child with both the book and card boxes checked. A coworker says it needs two applications.",
    q: "What is correct?",
    o: ["One application with both boxes checked covers both, and the fees add together", "Two applications are needed, one for the book and one for the card", "Process the book now and ask for the card application later", "Reject it as incomplete and send it back to the courier"],
    c: [0], why: "A book and a card can be requested on one application. Check both boxes, then add the application fees together and apply the expedite and execution fees as usual.", ref: U },
  { id: 122, cat: 'cour', delay: 6, title: "Fewer applications than the manifest",
    story: "At Window 20 you open a package. The manifest lists 8 applications, but only 7 are inside.",
    q: "What do you do?",
    o: ["Do not initial the full count; tell the TL, who has you fill out the form", "Initial the manifest at 8, then carry on with the seven you have", "Take an application from another package to fill the gap", "Send the whole package back to the courier company"],
    c: [0], why: "A package that does not match its manifest is a discrepancy. Notify the TL, who has you complete the form. Never initial a count you did not verify.", ref: U },
  { id: 136, cat: 'chk', delay: 6, game: 'sort', title: "Sort the checks",
    story: "Today is December 8, 2026. Seven check problems come through the 5-day tray.",
    q: "Drag each problem into Can accept or Cannot accept.",
    buckets: [{ e: '✅', t: 'Can accept' }, { e: '⛔', t: 'Cannot accept (process as zero)' }],
    items: [{ t: 'No date written', b: 1 }, { t: 'No applicant name', b: 0 }, { t: 'No address', b: 0 }, { t: 'Dated Dec 20, 2026', b: 1 }, { t: 'Dated 90 days ago', b: 0 }, { t: 'Dated 200 days ago', b: 1 }, { t: 'Numbers and words differ', b: 1 }],
    o: [], c: [], why: "Cannot accept: no date, forward-dated, older than 180 days, numbers and words that disagree. Can accept: a missing applicant name or address (the specialist writes them in) and a backdated check up to 180 days.", ref: U + 'how-apply/fees.html' },
  { id: 137, cat: 'pay', delay: 5, game: 'sort', title: "Who gets which payment?",
    story: "A 5-day application is ready to be paid. Each charge goes either to the Department of State or to the acceptance facility.",
    q: "Drag each charge to where it is paid.",
    buckets: [{ e: '🏛️', t: 'Department of State' }, { e: '🏢', t: 'Acceptance facility' }],
    items: [{ t: 'Application fee', b: 0 }, { t: 'Expedite fee, $60', b: 0 }, { t: '1-3 day delivery, $26.87', b: 0 }, { t: 'Execution fee, $35', b: 1 }],
    o: [], c: [], why: "The application fee, the expedite fee and the optional 1-3 day delivery fee are paid to the Department of State. The $35 execution fee is a separate payment to the acceptance facility and is never combined with the State payment.", ref: U + 'how-apply/fees.html' },
  { id: 138, cat: 'pay', delay: 6, game: 'sort', title: "Match the total",
    story: "Four customers are waiting. Each total includes the execution fee and any expedite.",
    q: "Drag each customer to the total they owe.",
    buckets: [{ e: '💵', t: '$165' }, { e: '💵', t: '$210' }, { e: '💵', t: '$225' }, { e: '💵', t: '$255' }],
    items: [{ t: 'Adult first book, routine', b: 0 }, { t: 'Child book and card, 5-day', b: 1 }, { t: 'Adult first book with expedite', b: 2 }, { t: 'Adult book and card, 5-day', b: 3 }],
    o: [], c: [], why: "Adult book routine: $130 + $35 = $165. Child book and card, 5-day: $100 + $15 + $60 + $35 = $210. Adult book with expedite: $130 + $60 + $35 = $225. Adult book and card, 5-day: $130 + $30 + $60 + $35 = $255.", ref: U + 'how-apply/fees.html' },
  { id: 139, cat: 'cour', delay: 6, game: 'order', title: "A courier package, step by step",
    story: "A courier package is waiting at Window 20.",
    q: "Put the steps in the right order. Tap a step to place it, tap a placed step to take it back.",
    steps: ["Collect the package at Window 20 (7:30am to 9:00am)", "Check the courier signed it on the manifest", "Verify the count and initial the manifest", "Prepare each application: barcode, '5 days', courier number", "Click Accept in TDIS and clip the receipts", "Batch up to 25 and log it on the Courier Tracker"],
    o: [], c: [], why: "Take the package in at Window 20, confirm the courier's signature and the count against the manifest, prepare each application, accept it in TDIS (three receipts), then batch no more than 25 and log the batch. Follow your own SOP if its order differs.", ref: U },
  { id: 140, cat: 'chk', delay: 6, game: 'order', title: "Check review, in order",
    story: "You pick up a check from the 5-day tray.",
    q: "Put your review steps in order. Tap a step to place it.",
    steps: ["Is there a date? No date: process as zero", "Is the date in the future? Forward-dated: process as zero", "Is it older than 180 days? Too old: process as zero", "Do the numbers and words match? If not: process as zero", "Missing name or address? The specialist writes it in", "All clear: accept the check"],
    o: [], c: [], why: "Work through the date first (present, not forward, within 180 days), then the amounts, then the fields the specialist can fill in. Only a clean check is accepted.", ref: U + 'how-apply/fees.html' },
  { id: 141, cat: 'cour', delay: 5, game: 'memory', title: "Courier numbers memory",
    story: "Flip the cards and pair each courier rule with its number or place.",
    q: "Match all six pairs. Fewer misses means a better score.",
    pairs: [["Applications per package", "Up to 12"], ["Applications per batch", "No more than 25"], ["Courier collection time", "7:30am to 9:00am"], ["Courier intake", "Window 20"], ["Where '5 days' is written", "Upper left corner"], ["Congressional courier days", "Tuesday and Thursday"]],
    o: [], c: [], why: "Up to 12 applications per package, no more than 25 per batch, collection 7:30am to 9:00am, courier intake at Window 20, '5 days' goes in the upper left corner, and Congressional courier arrives Tuesday and Thursday (yellow batch).", ref: U },
  { id: 142, cat: 'pay', delay: 5, game: 'memory', title: "Fee memory",
    story: "Flip the cards and pair each fee with its amount.",
    q: "Match all six pairs.",
    pairs: [["Child book (under 16)", "$100"], ["Adult book", "$130"], ["Child card", "$15"], ["Adult card", "$30"], ["Execution fee", "$35"], ["Expedite fee", "$60"]],
    o: [], c: [], why: "Child book $100, adult book $130, child card $15, adult card $30, execution fee $35 (paid to the facility), expedite $60. The 1-3 day delivery fee is $26.87.", ref: U + 'how-apply/fees.html' },
  { id: 143, cat: 'chk', delay: 5, game: 'memory', title: "Check rules memory",
    story: "Flip the cards and pair each check problem with what happens.",
    q: "Match all six pairs.",
    pairs: [["Backdated limit", "180 days"], ["No date", "Process as zero"], ["Forward-dated", "Not acceptable: future date"], ["No applicant name", "Specialist writes it"], ["No address", "Specialist writes it too"], ["Numbers differ from words", "Not acceptable: amounts disagree"]],
    o: [], c: [], why: "Backdated up to 180 days is fine. No date is processed as zero, a forward-dated check or one whose amounts disagree cannot be accepted, and the specialist writes in a missing name or address.", ref: U + 'how-apply/fees.html' },
  { id: 150, cat: "pay", delay: 3, quick: true, title: "Quick call", story: "The counter accepts personal checks for the execution fee.", q: "True or false?", o: ["True", "False"], c: [1], why: "The counter takes credit cards only. Checks are reviewed only by the courier / 5-day area.", ref: U },
  { id: 151, cat: "pay", delay: 3, quick: true, title: "Quick call", story: "The adult passport book application fee is $130.", q: "True or false?", o: ["True", "False"], c: [0], why: "Adult book application fee is $130 (the $35 execution fee is separate).", ref: U },
  { id: 152, cat: "pay", delay: 3, quick: true, title: "Quick call", story: "The execution fee on a DS-11 is $35.", q: "True or false?", o: ["True", "False"], c: [0], why: "Every DS-11 carries a $35 execution fee, paid to the acceptance facility.", ref: U },
  { id: 153, cat: "pay", delay: 3, quick: true, title: "Quick call", story: "An eligible adult DS-82 renewal pays a $35 execution fee.", q: "True or false?", o: ["True", "False"], c: [1], why: "A DS-82 renewal has no execution fee because no in-person acceptance is needed.", ref: U },
  { id: 154, cat: "pay", delay: 3, quick: true, title: "Quick call", story: "Expedite service costs $60 extra.", q: "True or false?", o: ["True", "False"], c: [0], why: "Expedite is $60 and is the customer's choice (5-day courier work always includes it).", ref: U },
  { id: 155, cat: "pay", delay: 3, quick: true, title: "Quick call", story: "The passport book application fee for a child under 16 is $100.", q: "True or false?", o: ["True", "False"], c: [0], why: "Under 16: $100 for the book, $15 for the card.", ref: U },
  { id: 156, cat: "pay", delay: 3, quick: true, title: "Quick call", story: "The 1-3 day delivery fee is $26.87 and speeds up processing.", q: "True or false?", o: ["True", "False"], c: [1], why: "The $26.87 delivery fee only speeds up the return shipping. It does not speed up processing.", ref: U },
  { id: 157, cat: "pay", delay: 3, quick: true, title: "Quick call", story: "The application fee and the execution fee are paid to the same place.", q: "True or false?", o: ["True", "False"], c: [1], why: "The application fee goes to the Department of State; the execution fee goes to the acceptance facility.", ref: U },
  { id: 158, cat: "pay", delay: 3, quick: true, title: "Quick call", story: "A 16-year-old pays the minor book fee of $100.", q: "True or false?", o: ["True", "False"], c: [1], why: "From age 16 the adult fee of $130 applies.", ref: U },
  { id: 159, cat: "chk", delay: 3, quick: true, title: "Quick call", story: "A check with no date can be accepted.", q: "True or false?", o: ["True", "False"], c: [1], why: "No date: cannot accept; process the payment as zero.", ref: U },
  { id: 160, cat: "chk", delay: 3, quick: true, title: "Quick call", story: "A check with no applicant name can be accepted and the specialist writes the name in.", q: "True or false?", o: ["True", "False"], c: [0], why: "A missing applicant name does not stop acceptance.", ref: U },
  { id: 161, cat: "chk", delay: 3, quick: true, title: "Quick call", story: "A check dated tomorrow can be accepted.", q: "True or false?", o: ["True", "False"], c: [1], why: "A forward-dated check cannot be accepted.", ref: U },
  { id: 162, cat: "chk", delay: 3, quick: true, title: "Quick call", story: "A check backdated 100 days can be accepted.", q: "True or false?", o: ["True", "False"], c: [0], why: "Backdated checks can be accepted up to 180 days.", ref: U },
  { id: 163, cat: "chk", delay: 3, quick: true, title: "Quick call", story: "A check backdated 200 days can be accepted.", q: "True or false?", o: ["True", "False"], c: [1], why: "Past 180 days the check is too old.", ref: U },
  { id: 164, cat: "chk", delay: 3, quick: true, title: "Quick call", story: "If the numbers and the words on a check disagree, it can still be accepted.", q: "True or false?", o: ["True", "False"], c: [1], why: "The numerical and written amounts must match, or it cannot be accepted.", ref: U },
  { id: 165, cat: "chk", delay: 3, quick: true, title: "Quick call", story: "A check with no address can be accepted and the specialist writes the address in.", q: "True or false?", o: ["True", "False"], c: [0], why: "A missing address does not stop acceptance.", ref: U },
  { id: 166, cat: "cour", delay: 3, quick: true, title: "Quick call", story: "A courier package holds up to 12 applications.", q: "True or false?", o: ["True", "False"], c: [0], why: "Up to 12 per package; more than that goes to the TL.", ref: U },
  { id: 167, cat: "cour", delay: 3, quick: true, title: "Quick call", story: "A courier batch holds up to 25 applications.", q: "True or false?", o: ["True", "False"], c: [0], why: "No more than 25 applications per batch.", ref: U },
  { id: 168, cat: "cour", delay: 3, quick: true, title: "Quick call", story: "Courier intake is accepted at Window 20.", q: "True or false?", o: ["True", "False"], c: [0], why: "Courier intake is accepted at Window 20.", ref: U },
  { id: 169, cat: "cour", delay: 3, quick: true, title: "Quick call", story: "A yellow batch is used for 5-day courier work.", q: "True or false?", o: ["True", "False"], c: [1], why: "Yellow is for Congressional courier. 5-day work goes in a purple or white batch.", ref: U },
  { id: 170, cat: "cour", delay: 3, quick: true, title: "Quick call", story: "'5 days' is written in the lower right corner of a 5-day courier application.", q: "True or false?", o: ["True", "False"], c: [1], why: "'5 days' is written in the upper left corner.", ref: U },
  { id: 171, cat: "cour", delay: 3, quick: true, title: "Quick call", story: "Envelopes with PII and acceptance receipts are shredded.", q: "True or false?", o: ["True", "False"], c: [0], why: "Shred envelopes with PII and acceptance receipts in the shred box under your workstation.", ref: U },
  { id: 172, cat: "cour", delay: 3, quick: true, title: "Quick call", story: "Manifests are shredded once the package has been checked.", q: "True or false?", o: ["True", "False"], c: [1], why: "Manifests are initialed and filed in the cabinet, not shredded.", ref: U },
  { id: 173, cat: "photo", delay: 3, quick: true, title: "Quick call", story: "A passport photo must be 2 x 2 inches.", q: "True or false?", o: ["True", "False"], c: [0], why: "Photos must be exactly 2 x 2 inches.", ref: U },
  { id: 174, cat: "photo", delay: 3, quick: true, title: "Quick call", story: "A photo taken 8 months ago is acceptable.", q: "True or false?", o: ["True", "False"], c: [1], why: "The photo must have been taken within the last 6 months.", ref: U },
  { id: 175, cat: "photo", delay: 3, quick: true, title: "Quick call", story: "Eyeglasses are allowed in a passport photo.", q: "True or false?", o: ["True", "False"], c: [1], why: "Glasses are not allowed unless a signed medical statement says they cannot be removed.", ref: U },
  { id: 176, cat: "id", delay: 3, quick: true, title: "Quick call", story: "The front and back of the ID go on one side of a single sheet.", q: "True or false?", o: ["True", "False"], c: [0], why: "Copy front and back on one side of one sheet of plain white 8.5 x 11 paper.", ref: U },
  { id: 177, cat: "info", delay: 3, quick: true, title: "Quick call", story: "Applicants under 16 may apply without being present.", q: "True or false?", o: ["True", "False"], c: [1], why: "Applicants under 16 must appear in person.", ref: U },
  { id: 178, cat: "orig", delay: 3, quick: true, title: "Quick call", story: "A photocopy of a birth certificate is enough as citizenship evidence.", q: "True or false?", o: ["True", "False"], c: [1], why: "Original or certified evidence is required, plus a photocopy.", ref: U },
  { id: 179, cat: "id", delay: 3, quick: true, title: "Quick call", story: "An expired driver license is acceptable primary ID.", q: "True or false?", o: ["True", "False"], c: [1], why: "Primary ID must be valid.", ref: U },
  { id: 180, cat: "id", delay: 3, quick: true, title: "Quick call", story: "Form DS-71 is used when an applicant has no photo ID and needs an identifying witness.", q: "True or false?", o: ["True", "False"], c: [0], why: "DS-71 is the affidavit of an identifying witness.", ref: U },
  { id: 181, cat: "svc", delay: 3, quick: true, title: "Quick call", story: "A passport card can be used to fly internationally.", q: "True or false?", o: ["True", "False"], c: [1], why: "The card is for land and sea entry from Canada, Mexico, the Caribbean and Bermuda only.", ref: U },
  { id: 190, cat: "pay", delay: 5, game: "build", title: "Register: first adult book", story: "A 34-year-old applies for a first passport book, routine service, in person.", q: "Tap the charges that belong on the bill. The total updates as you go, then press Charge.", chips: [{"t": "Adult book application fee", "v": 130}, {"t": "Child book application fee", "v": 100}, {"t": "Execution fee", "v": 35}, {"t": "Expedite fee", "v": 60}, {"t": "1-3 day delivery", "v": 26.87}], correct: [0, 2], o: [], c: [], why: "$130 application + $35 execution = $165.", ref: U + 'how-apply/fees.html' },
  { id: 191, cat: "pay", delay: 5, game: "build", title: "Register: adult card only", story: "A 41-year-old applies for a first passport card only, routine service, in person.", q: "Tap the charges that belong on the bill. The total updates as you go, then press Charge.", chips: [{"t": "Adult card application fee", "v": 30}, {"t": "Child card application fee", "v": 15}, {"t": "Execution fee", "v": 35}, {"t": "Expedite fee", "v": 60}], correct: [0, 2], o: [], c: [], why: "$30 application + $35 execution = $65.", ref: U + 'how-apply/fees.html' },
  { id: 192, cat: "pay", delay: 5, game: "build", title: "Register: child book and card, 5-day", story: "A 10-year-old's courier package asks for a book and a card with 5-day service.", q: "Tap the charges that belong on the bill. The total updates as you go, then press Charge.", chips: [{"t": "Child book application fee", "v": 100}, {"t": "Child card application fee", "v": 15}, {"t": "Adult book application fee", "v": 130}, {"t": "Expedite fee", "v": 60}, {"t": "Execution fee", "v": 35}], correct: [0, 1, 3, 4], o: [], c: [], why: "$100 + $15 + $60 expedite + $35 execution = $210.", ref: U + 'how-apply/fees.html' },
  { id: 193, cat: "pay", delay: 5, game: "build", title: "Register: DS-82 renewal", story: "An adult renews a passport book by mail with a DS-82, routine service.", q: "Tap the charges that belong on the bill. The total updates as you go, then press Charge.", chips: [{"t": "Adult book application fee", "v": 130}, {"t": "Execution fee", "v": 35}, {"t": "Expedite fee", "v": 60}, {"t": "Adult card application fee", "v": 30}], correct: [0], o: [], c: [], why: "A DS-82 renewal pays only the $130 application fee. There is no execution fee.", ref: U + 'how-apply/fees.html' },
  { id: 194, cat: "pay", delay: 5, game: "build", title: "Register: expedite and fast return", story: "An adult first book with expedite service and the 1-3 day delivery.", q: "Tap the charges that belong on the bill. The total updates as you go, then press Charge.", chips: [{"t": "Adult book application fee", "v": 130}, {"t": "Expedite fee", "v": 60}, {"t": "Execution fee", "v": 35}, {"t": "1-3 day delivery", "v": 26.87}, {"t": "Adult card application fee", "v": 30}], correct: [0, 1, 2, 3], o: [], c: [], why: "$130 + $60 + $35 + $26.87 = $251.87.", ref: U + 'how-apply/fees.html' },
  { id: 195, cat: "pay", delay: 5, game: "build", title: "Register: 16-year-old, 5-day", story: "A courier package: first passport book for a 16-year-old, 5-day service.", q: "Tap the charges that belong on the bill. The total updates as you go, then press Charge.", chips: [{"t": "Adult book application fee", "v": 130}, {"t": "Child book application fee", "v": 100}, {"t": "Expedite fee", "v": 60}, {"t": "Execution fee", "v": 35}], correct: [0, 2, 3], o: [], c: [], why: "From age 16 the adult fee applies: $130 + $60 + $35 = $225.", ref: U + 'how-apply/fees.html' },
  { id: 200, cat: "chk", delay: 5, logic: true, title: "Odd one out: the check tray",
    story: "Today is December 8, 2026. Four otherwise clean checks are dated Sep 14, Oct 28, Dec 3 and Dec 14, 2026.",
    q: "Three can be accepted. Which one cannot?",
    o: ["The check dated Dec 14, 2026", "The check dated Sep 14, 2026", "The check dated Oct 28, 2026", "The check dated Dec 3, 2026"],
    c: [0], why: "Dec 14 is in the future, so it is forward-dated. Sep 14 (85 days), Oct 28 (41 days) and Dec 3 (5 days) are all within 180 days.", ref: U + 'how-apply/fees.html' },
  { id: 201, cat: "pay", delay: 5, logic: true, title: "Impossible total",
    story: "Every one of these customers is in a 5-day courier package. Only one of the totals below could never be right for a single application (execution fee included).",
    q: "Which total is impossible?",
    o: ["$200", "$195", "$210", "$225"],
    c: [0], why: "With $60 expedite and $35 execution: child book $195, child book and card $210, adult book $225 are all possible. Nothing adds up to $200.", ref: U + 'how-apply/fees.html' },
  { id: 202, cat: "pay", delay: 5, logic: true, title: "Work backwards: $225",
    story: "A customer paid exactly $225 in total on a first adult application, execution fee included.",
    q: "What did they buy?",
    o: ["Passport book with expedite service", "Passport book and card, routine", "Passport book with 1-3 day delivery", "Child book and card with expedite"],
    c: [0], why: "$130 + $60 expedite + $35 execution = $225. Book and card routine is $195, book with delivery is $191.87, and child book and card with expedite is $210.", ref: U + 'how-apply/fees.html' },
  { id: 203, cat: "pay", delay: 5, logic: true, title: "Work backwards: $135",
    story: "A parent paid $135 at the counter for one child, routine service.",
    q: "What was it for?",
    o: ["A passport book for a child under 16", "A passport book for an adult", "A passport card for an adult", "A passport card for a child under 16"],
    c: [0], why: "Child book $100 + $35 execution = $135. An adult book is $165, an adult card $65 and a child card $50.", ref: U + 'how-apply/fees.html' },
  { id: 204, cat: "cour", delay: 5, logic: true, title: "Room left in the batch",
    story: "A purple batch already holds 18 applications. A new package of 12 arrives at Window 20.",
    q: "How many of the 12 can go into this batch?",
    o: ["7", "12", "6", "25"],
    c: [0], why: "A batch holds no more than 25 applications, so 25 - 18 = 7 more can go in. The rest start the next batch.", ref: U + 'how-apply/fees.html' },
  { id: 205, cat: "chk", delay: 5, logic: true, title: "How many problems?",
    story: "Today is December 8, 2026. A check is dated Nov 30. The applicant name and address are blank, and the numbers and words both say $175.",
    q: "How many problems stop you from accepting it?",
    o: ["None, it can be accepted", "One", "Two", "Three"],
    c: [0], why: "The date is 8 days old and the amounts match. A missing name and address are filled in by the specialist, so nothing stops acceptance.", ref: U + 'how-apply/fees.html' },
  { id: 206, cat: "photo", delay: 5, logic: true, title: "What is NOT a reason to reject?",
    story: "Four photos are on your desk. Each has one feature listed below.",
    q: "Which feature is NOT a reason to reject a photo?",
    o: ["Exactly 2 x 2 inches in size", "A shadow across the face", "Glasses with no medical statement", "Taken nine months ago"],
    c: [0], why: "A 2 x 2 inch size is the correct size. A shadow, glasses without a medical statement, and a photo older than 6 months each need a retake.", ref: U + 'how-apply/fees.html' },
  { id: 207, cat: "cour", delay: 5, logic: true, title: "Which comes second?",
    story: "In a 5-day courier package, the steps run: collect at Window 20, check the courier signature, verify and initial the count, prepare, accept in TDIS, batch.",
    q: "Which step comes right after checking the courier signature?",
    o: ["Verify the count and initial the manifest", "Prepare each application", "Click Accept in TDIS", "Batch the applications"],
    c: [0], why: "After confirming the signature, verify the package against the manifest count and initial it, before preparing and accepting applications.", ref: U + 'how-apply/fees.html' },
  { id: 210, cat: 'photo', delay: 6, game: 'sort', title: "Photo: accept or retake",
    story: "Six photos come across the desk.",
    q: "Drag each photo into Accept or Retake.",
    buckets: [{ e: '✅', t: 'Accept' }, { e: '🔁', t: 'Retake' }],
    items: [{ t: 'Taken 2 months ago, plain white background', b: 0 }, { t: 'Glasses, no medical statement', b: 1 }, { t: 'Shadow across the face', b: 1 }, { t: 'Neutral expression, both eyes open, 2 x 2 inches', b: 0 }, { t: 'Filtered selfie from a phone', b: 1 }, { t: 'A parent\'s hand holds the baby in the picture', b: 1 }],
    o: [], c: [], why: "Accept a recent 2 x 2 photo with a plain white background and a neutral expression. Retake glasses (without a medical statement), shadows, filtered or altered selfies, and any photo showing another person or hand.", ref: U },
  { id: 211, cat: 'info', delay: 5, game: 'memory', title: "Forms memory",
    story: "Flip the cards and pair each form with what it is for.",
    q: "Match all six pairs.",
    pairs: [["DS-11", "First-time or in-person application"], ["DS-82", "Renewal by mail"], ["DS-64", "Lost or stolen passport statement"], ["DS-71", "Identifying witness affidavit"], ["DS-3053", "Consent of an absent parent"], ["DS-5504", "Name change within one year"]],
    o: [], c: [], why: "DS-11 first-time or in-person, DS-82 renewal by mail, DS-64 lost or stolen statement, DS-71 identifying witness, DS-3053 notarized consent of an absent parent, DS-5504 name change or correction for a recent passport.", ref: U },
  { id: 212, cat: 'id', delay: 6, game: 'order', title: "Photocopy the ID, in order",
    story: "An applicant hands you a valid driver license as primary ID.",
    q: "Put the steps in the right order. Tap a step to place it.",
    steps: ["Check the ID is valid and the photo matches the applicant", "Copy the front and back on one side of one sheet of plain white 8.5 x 11 paper", "Check both sides are readable on the copy", "Return the original ID to the applicant", "Attach the copy to the application"],
    o: [], c: [], why: "Check the ID, make one copy with both sides on one side of a single plain white sheet, check it is readable, give the original back, and attach the copy.", ref: U },
  { id: 213, cat: 'orig', delay: 6, game: 'sort', title: "Keep it or hand it back?",
    story: "An applicant brings several documents and asks which ones leave with the application.",
    q: "Drag each document to where it goes.",
    buckets: [{ e: '📎', t: 'Goes with the application' }, { e: '🤝', t: 'Returned at the counter' }],
    items: [{ t: 'Original birth certificate (citizenship evidence)', b: 0 }, { t: 'Naturalization certificate', b: 0 }, { t: 'Driver license after it is copied', b: 1 }, { t: 'Original marriage certificate for a name change', b: 0 }, { t: 'Most recent passport book', b: 0 }, { t: 'Her own photocopies of the ID', b: 0 }],
    o: [], c: [], why: "Citizenship evidence, name-change documents and the most recent passport go with the application (originals are mailed back separately). The ID is checked, copied and handed back at the counter.", ref: U },
];
// Shuffle answer order once per page load so the correct answer is not always in the same position.
CASES.forEach(cs => { if (!cs.spot && !cs.quick && cs.o && cs.o.length > 1) { const idx = cs.o.map((_, i) => i); for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = idx[i]; idx[i] = idx[j]; idx[j] = t; } cs.o = idx.map(i => cs.o[i]); cs.c = cs.c.map(k => idx.indexOf(k)); } });
const CAT_NAME = {}; CATS.forEach(c => CAT_NAME[c.id] = c.e + ' ' + c.n);
const NAMES = {1:'Maria Santos',2:'Daniel Reyes',3:'Priya Nair',4:'Omar Haddad',5:'Linda Brooks',6:'Tom Becker',7:'Amina Yusuf',8:'Carlos Mena',9:'Jessica Hall',10:'Rosa Delgado',11:'Ken Watanabe',12:'Maria Lopez',13:'Walk-in applicant',14:'Mother with child',15:'Sam Porter',16:'Nina Kowalski',17:'Ahmed Farouk',18:'Elena Petrova',19:'Grace Okafor',20:'Hector Ruiz',21:'Walter Grant',22:'Beatrice Lang',23:'Paulo Costa',24:'Sofia Marin',25:'Ana Vidal',26:'Jordan Tate',27:'Mei Lin',28:'Dean Murphy',29:'Lucille Bates',30:'Erik Solberg',31:'Yuki Tanaka',32:'Father at the window',33:'Nadia Karim',34:'Rafael Ortiz',35:'Helen Wright',36:'Isabel Moreau',37:'Tony Russo',38:'Your own desk',74:'Mr. Alvarez',75:'Customer with cash',76:'Dana Cole',77:'Marcus Bell',78:'Priya Nair',79:'Mother with child',80:'Father at the window',81:'Carlos Mena',82:'Helen Ward',83:'Maria Santos',84:'Sofia Reed',85:'Jordan Pike',86:'Cashier desk',87:'Mother with two kids',88:'Nora Hale',89:'Victor Lam',90:'Courier tray',91:'Courier tray',92:'Courier tray',93:'Courier tray',94:'Courier tray',95:'Courier tray',96:'Courier tray',97:'Courier tray',98:'Courier tray',99:'Customer with a check',100:'Courier package',101:'Courier package',102:'Courier package',103:'Courier company',104:'Courier application',105:'Courier application',106:'Courier application',107:'Courier batch',108:'Congressional courier',109:'Courier desk',110:'Courier package',111:'Courier desk',123:'Courier tray',124:'Courier tray',125:'Courier tray',126:'Courier tray',127:'Courier tray',128:'Courier tray',129:'Courier tray',130:'Courier tray',131:'Courier tray',132:'Courier tray',133:'Courier tray',134:'Courier tray',135:'Courier tray',136:'Check tray',137:'Cashier desk',138:'Four customers',139:'Window 20',140:'Courier tray',141:'Courier desk',142:'Cashier desk',143:'Courier tray',150:'Quick call',151:'Quick call',152:'Quick call',153:'Quick call',154:'Quick call',155:'Quick call',156:'Quick call',157:'Quick call',158:'Quick call',159:'Quick call',160:'Quick call',161:'Quick call',162:'Quick call',163:'Quick call',164:'Quick call',165:'Quick call',166:'Quick call',167:'Quick call',168:'Quick call',169:'Quick call',170:'Quick call',171:'Quick call',172:'Quick call',173:'Quick call',174:'Quick call',175:'Quick call',176:'Quick call',177:'Quick call',178:'Quick call',179:'Quick call',180:'Quick call',181:'Quick call',190:'Cashier register',191:'Cashier register',192:'Cashier register',193:'Cashier register',194:'Cashier register',195:'Cashier register',200:'Check tray',201:'Courier tray',202:'Customer',203:'Parent at the window',204:'Courier desk',205:'Check tray',206:'Photo desk',207:'Window 20',210:'Photo desk',211:'Forms desk',212:'ID desk',213:'Document desk',112:'Courier driver',113:'Courier package',114:'Parent at the window',115:'Courier package',116:'Courier package',117:'Courier package',118:'Courier package',119:'Courier worksheet',120:'Courier package',121:'Courier package',122:'Window 20'};
const COLORS = ['#1b3a6b','#a8321f','#1f6a45','#6a3d8f','#8a5a00','#0f6b7a'];
const BADGES = [
  { id: 'first', n: 'First Shift', d: 'Finish any shift or drill.' },
  { id: 'perfect', n: 'Perfect Packet', d: 'Every case right in a shift.' },
  { id: 'combo', n: 'On a Roll', d: 'Reach a streak of 6.' },
  { id: 'speed', n: 'Speed Demon', d: '5 fast correct answers in a game.' },
  { id: 'clean', n: 'Zero Delay', d: 'No delay days across 5+ cases.' },
  { id: 'survivor', n: 'Marathon Survivor', d: 'Finish the marathon with a life left.' },
  { id: 'eagle', n: 'Eagle Eye', d: 'Get 3 document checks right in one game.' }
].concat(CATS.map(c => ({ id: 'pro_' + c.id, n: c.n + ' Pro', d: 'Perfect drill in ' + c.n + '.' }))).concat([
  { id: 'santa', n: 'Santa\'s Helper', d: 'Open Santa\'s gift at your desk.', hol: 1 },
  { id: 'bells', n: 'Sleigh Bell Ringer', d: 'Ring the sleigh bells 5 times.', hol: 1 },
  { id: 'nice', n: 'Nice List', d: '90% or better on a shift of 8+ cases in December.', hol: 1 }]);
const BASE = 'display:flex;align-items:center;gap:12px;text-align:left;width:100%;min-height:52px;padding:10px 14px;border-radius:8px;font-size:16px;color:#14233f;box-sizing:border-box;';
const KEY = 'counterdesk.v1';
const ROLES = [{ id: 'all', e: '🌐', n: 'All roles', d: 'Every case, mixed.' }, { id: 'greeter', e: '👋', n: 'Greeter / Check-in', d: 'Catch problems at the door, before the customer reaches the window.' },
  { id: 'agent', e: '🛂', n: 'Acceptance agent', d: 'Verify identity, citizenship evidence, photocopies and signatures.' }, { id: 'data', e: '⌨️', n: 'Data entry', d: 'Type exactly what the documents say and catch mismatches.' }, { id: 'cashier', e: '💵', n: 'Cashier', d: 'Get fees, expedite and payees right.' }, { id: 'courier', e: '📦', n: 'Courier / 5-day service', d: 'Review the checks that arrive with 5-day service packets.' }];
const RMAP = { greeter: [88,74,75,82,83,68,69,70,71,72,73,22,1,2,3,4,5,6,7,8,19,20,21,23,24,25,26,27,28,29,32,33,39,41,45,46,48,49,50,52,55,56,58,59,60,62,63,64,65,66], cashier: [136,137,138,140,142,143,113,114,115,116,117,118,119,120,123,124,125,126,127,128,129,130,131,132,133,134,135,99,90,91,92,93,94,95,96,97,98,88,89,74,75,76,77,78,79,80,81,82,83,84,85,86,87,1,2,3,4,19,22,44,66], courier: [136,137,138,139,140,141,142,143,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,111,100,101,102,103,104,105,106,107,108,109,110,90,91,92,93,94,95,96,97,98,99], data: [11,12,13,14,15,33,34,35,36,37,40,41,42,43,47,53,54,55,56,57,60,61,62,63,67] };
const rolesOf = id => ['agent'].concat(Object.keys(RMAP).filter(r => RMAP[r].indexOf(id) >= 0));
CASES.forEach(c => { const rs = (c.quick || c.logic || c.game === 'build') ? (c.cat === 'pay' || c.cat === 'chk' ? ['cashier', 'courier'] : c.cat === 'cour' ? ['courier'] : (c.game === 'build' ? ['cashier', 'courier'] : ['greeter'])) : []; rs.forEach(r => { if (RMAP[r].indexOf(c.id) < 0) RMAP[r].push(c.id); }); });
[210, 211, 212, 213].forEach(id => ['greeter', 'data'].forEach(r => { if (RMAP[r].indexOf(id) < 0) RMAP[r].push(id); }));
const poolIds = (role, cat) => CASES.filter(c => (role === 'all' || rolesOf(c.id).indexOf(role) >= 0) && (!cat || c.cat === cat)).map(c => c.id);
const shuf = a => a.slice().sort(() => Math.random() - 0.5);
const LEVELS = ['Trainee', 'Counter Clerk', 'Acceptance Agent', 'Senior Agent', 'Lead Agent', 'Master Verifier', 'Passport Pro'];
const lvlOf = xp => 1 + Math.floor(Math.sqrt(xp / 40));
const lvlName = l => LEVELS[Math.min(l - 1, LEVELS.length - 1)];
const FACES = ['👩','👨','🧑','👵','👴','👩‍🦱','👨‍🦰','🧔','👩‍🦳','🧑‍🦲'];
const SHAPES = [{ pd: 'M50 4C62 12 78 12 92 10C92 50 86 78 50 104C14 78 8 50 8 10C22 12 38 12 50 4Z', rib: 1 },
  { pd: 'M50 4L94 30L84 86L50 104L16 86L6 30Z', rib: 0 }, { pd: 'M10 8H90V58A40 40 0 0 1 10 58Z', rib: 0 }];
const GR = ['gGold', 'gSilver', 'gBronze', 'gBlue', 'gGreen', 'gPurple'];
const RINGS = { gRed: '#f3c4c4', gGold: '#f6d3b3', gSilver: '#d6d6d6', gBronze: '#cdb8ad', gBlue: '#c4d4ff', gGreen: '#c6efd9', gPurple: '#e0ccf7', gGray: '#cfcfcf' };
const BEMOJI = { santa: '🎅', bells: '🔔', nice: '🎄', first: '🎟️', perfect: '💯', combo: '🔥', speed: '⚡', clean: '✅', survivor: '🛡️', eagle: '🦅', pro_svc: '💵', pro_pay: '💳', pro_chk: '🧾', pro_cour: '📦', pro_photo: '📸', pro_id: '🆔', pro_info: '📝', pro_orig: '📜' };
const art = (i, locked, emoji) => { const sh = SHAPES[i % 3], g = locked ? 'gGray' : (window.__xmas ? ['gRed', 'gGreen', 'gGold'][i % 3] : GR[i % GR.length]);
  return { pd: sh.pd, rib: sh.rib, fill: 'url(#' + g + ')', ring: RINGS[g], emoji: locked ? '🔒' : emoji, svgStyle: locked ? 'opacity:.65;' : '' }; };
const inSeason = () => { const d = new Date(), m = d.getMonth(); return m === 11 || (m === 0 && d.getDate() <= 6); };
const xmasLabel = () => { const n = new Date(), y = n.getFullYear(), t = new Date(y, 11, 25), today = new Date(y, n.getMonth(), n.getDate()), k = Math.round((t - today) / 86400000); return k > 1 ? k + ' days to Christmas' : k === 1 ? 'Christmas is tomorrow' : k === 0 ? 'Merry Christmas!' : 'Happy holidays!'; };
const dayStr = (d) => { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const yesterdayStr = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayStr(d); };
const seedPick = (arr, n, seed) => {
  let h = 2166136261; for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
  const rnd = () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const a = arr.slice().sort((x, y) => x - y);
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
  return a.slice(0, n);
};
const typeOf = c => c.quick ? 'quick' : c.game ? c.game : c.logic ? 'logic' : c.spot ? 'spot' : 'mcq';
// Build a queue that alternates formats (multiple choice, document check, drag and drop, order, memory, register, logic, true/false).
const mixQueue = (ids, n) => {
  const b = {}; shuf(ids).forEach(id => { const t = typeOf(CASES.find(c => c.id === id)); (b[t] = b[t] || []).push(id); });
  const out = [], used = {}; let prev = null; const total = Math.min(n || ids.length, ids.length);
  while (out.length < total) {
    const types = Object.keys(b).filter(t => b[t].length); if (!types.length) break;
    let cand = types.filter(t => t !== prev); if (!cand.length) cand = types;
    cand.sort((x, y) => (used[x] || 0) - (used[y] || 0) || b[y].length - b[x].length || Math.random() - 0.5);
    const t = cand[0]; out.push(b[t].pop()); used[t] = (used[t] || 0) + 1; prev = t;
  }
  return out;
};
const tMaxOf = c => c.quick ? 12000 : c.game ? 60000 : c.multi ? 40000 : 30000;
// Mini-games: 'sort' (drag items into boxes), 'order' (put steps in sequence), 'memory' (flip and match pairs).
const gm = c => c.game === 'order'
  ? { cap: 1, buckets: c.steps.map((_, i) => ({ e: String(i + 1), t: '' })), items: c.steps.map((t, i) => ({ t, b: i })) }
  : { cap: 99, buckets: c.buckets, items: c.items };
const initGame = c => {
  if (!c || !c.game) return null;
  if (c.game === 'memory') { const deck = []; c.pairs.forEach((p, i) => { deck.push({ p: i, t: p[0] }); deck.push({ p: i, t: p[1] }); }); return { deck: shuf(deck), open: [], matched: [], miss: 0, lock: false }; }
  if (c.game === 'build') return { sel: [] };
  return { place: {}, hold: null, order: shuf(gm(c).items.map((_, i) => i)) };
};
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { screen: 'home', mode: 'shift', cat: '', queue: [], idx: 0, sel: [], done: false, ok: false, timeout: false,
      score: 0, streak: 0, best: 0, delay: 0, hearts: 3, log: [], t: 30000, tMax: 30000, lastPts: 0, lastFast: false, fast: 0,
      step: 1, name: '', xp: 0, badges: [], daily: { last: '', streak: 0 }, board: [], rboard: null, boardTab: 'Shift', xmas: inSeason(), gift: '', giftMsg: '', rerr: false, profMsg: '', progName: '', agentId: '', timerOn: true, hard: true, muted: false, newBadges: [], xpGain: 0, lvlUp: false, boardMsg: '', endLabel: '', retired: false, shown: 0, confetti: [], tier: 3, role: 'all', spotOk: 0 };
  }
  componentDidMount() {
    try {
      const p = JSON.parse(window.localStorage.getItem(KEY) || 'null');
      if (p) this.setState({ name: p.name || '', xp: p.xp || 0, badges: p.badges || [], board: p.board || [], timerOn: p.timerOn !== false, hard: p.hard !== false, muted: !!p.muted, role: p.role || 'all', progName: p.progName || '', agentId: p.agentId || '', daily: p.daily || { last: '', streak: 0 }, gift: p.gift || '', xmas: p.xmas === undefined ? inSeason() : !!p.xmas });
    } catch (e) {}
    this.applyTheme();
    if ((this.state.name && this.state.name.trim()) || this.state.agentId) this.setState({ step: 3 });
    this.fetchBoard();
    this._boardTimer = setInterval(() => { if (this.state.screen === 'home' && !document.hidden) this.fetchBoard(); }, 45000);
    if ((this.state.name && this.state.name.trim()) || this.state.agentId) this.syncProfile(this.state.name, this.state.agentId);
    this.counter = setInterval(() => { const s = this.state; if (s.screen === 'result' && s.shown < s.score) this.setState({ shown: Math.min(s.score, s.shown + Math.max(1, Math.ceil(s.score / 40))) }); }, 40);
    this.timer = setInterval(() => {
      const s = this.state;
      if (s.screen !== 'play' || s.done || !s.timerOn) return;
      const t = s.t - 250;
      if (t <= 0) this.answer([], true); else this.setState({ t });
    }, 250);
  }
  remoteCfg() { const c = window.COUNTER_DESK_CONFIG || {}; return c.supabaseUrl && c.supabaseKey ? c : null; }
  bestPerPlayer(rows) {
    const m = {};
    rows.forEach(r => { const nk = this.nameKey(r.name), k = (nk && nk !== 'agent') ? 'name:' + nk : 'dev:' + (r.key || r.id); if (!m[k] || r.score > m[k].score) m[k] = r; });
    return Object.keys(m).map(k => m[k]).sort((x, y) => y.score - x.score).slice(0, 10);
  }
  baseMode(m) { return String(m || 'Shift').split(' · ')[0]; }
  bestPerMode(rows) { const by = {}; rows.forEach(r => { const b = this.baseMode(r.mode); (by[b] = by[b] || []).push(r); }); return Object.keys(by).reduce((a, b) => a.concat(this.bestPerPlayer(by[b])), []); }
  fetchBoard() {
    const c = this.remoteCfg(); if (!c) return Promise.resolve();
    const h = { apikey: c.supabaseKey, Authorization: 'Bearer ' + c.supabaseKey };
    const ctl = window.AbortController ? new AbortController() : null, to = setTimeout(() => { if (ctl) ctl.abort(); }, 12000);
    const grab = (path) => fetch(c.supabaseUrl + '/rest/v1/' + path, { headers: h, signal: ctl ? ctl.signal : undefined }).then(r => r.ok ? r.json() : Promise.reject(r.status));
    return grab('leaderboard_by_mode?select=name,score,right_count,total,mode,player_key&order=score.desc,created_at.asc&limit=500')
      .catch(() => grab('scores?select=client_id,name,score,right_count,total,mode,player_key&order=score.desc,created_at.asc&limit=500'))
      .then(rows => this.setState({ rboard: this.bestPerMode(rows.map(r => ({ id: r.player_key || r.client_id, key: r.player_key, name: r.name, score: r.score, right: r.right_count, total: r.total, mode: r.mode }))), rerr: false, boardAt: Date.now() }))
      .catch(() => this.setState({ rerr: true }))
      .then(() => clearTimeout(to));
  }
  deviceId() { try { let d = window.localStorage.getItem('counterdesk.dev'); if (!d) { d = String(Date.now()) + Math.floor(Math.random() * 1000); window.localStorage.setItem('counterdesk.dev', d); } return d; } catch (e) { return 'x' + Date.now(); } }
  postScore(entry) {
    const c = this.remoteCfg(); if (!c) return Promise.resolve();
    const s0 = this.state, named = s0.name && s0.name.trim() && this.nameKey(s0.name) !== 'agent';
    return (named || s0.agentId ? this.profKey(s0.name, s0.agentId) : Promise.resolve('')).then(pk => {
      const key = pk || ('dev:' + this.deviceId());
      return fetch(c.supabaseUrl + '/rest/v1/scores', { method: 'POST', headers: { apikey: c.supabaseKey, Authorization: 'Bearer ' + c.supabaseKey, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ client_id: String(entry.id), player_key: key, name: entry.name, score: entry.score, right_count: entry.right, total: entry.total, mode: entry.mode }) })
        .then(r => { if (!r.ok) throw new Error(r.status); return this.fetchBoard(); })
        .then(() => { const bm = this.baseMode(entry.mode), b = this.bestPerPlayer((this.state.rboard || []).filter(e => this.baseMode(e.mode) === bm)), k = b.findIndex(e => this.nameKey(e.name) === this.nameKey(entry.name) && (named || e.key === key || e.id === key));
          const best = k >= 0 ? b[k].score : entry.score;
          this.setState({ boardTab: bm, boardMsg: k < 0 ? 'Saved. Your best ' + bm + ' score is ' + best + ', not in the top 10 yet.' : (best > entry.score ? 'Your best ' + bm + ' score is still ' + best + ' (#' + (k + 1) + '). Beat it to climb.' : 'New best! You are #' + (k + 1) + ' on the ' + bm + ' leaderboard with ' + best + '.') });
        });
    }).catch(() => this.setState({ rerr: true }));
  }
  nameKey(n) { return String(n || '').normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase(); }
  cleanId(v) { return String(v || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(0, 12); }
  // The progress key. With a TDIS number it is a scrambled (SHA-256) form of that number, so the number itself is never stored or shown.
  profKey(name, id) {
    const cid = this.cleanId(id);
    if (!cid) { const k = this.nameKey(name); return Promise.resolve(k ? 'name:' + k : ''); }
    const txt = 'counterdesk|' + cid;
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      return window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt)).then(buf => 'id:' + Array.prototype.map.call(new Uint8Array(buf), x => ('0' + x.toString(16)).slice(-2)).join(''));
    }
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < txt.length; i++) { const ch = txt.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909); h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return Promise.resolve('id:f' + (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16));
  }
  syncProfile(name, id) {
    const c = this.remoteCfg();
    if (!c) { this.setState({ profMsg: '' }); return Promise.resolve(); }
    const cid = this.cleanId(id);
    if (id && id.trim() && cid.length < 3) { this.setState({ profMsg: 'The TDIS number needs at least 3 letters or numbers.' }); return Promise.resolve(); }
    if (!cid && !this.nameKey(name)) { this.setState({ profMsg: '' }); return Promise.resolve(); }
    const hd = { apikey: c.supabaseKey, Authorization: 'Bearer ' + c.supabaseKey };
    return this.profKey(name, id).then(key => fetch(c.supabaseUrl + '/rest/v1/profiles?select=display_name,xp,badges,role&name_key=eq.' + encodeURIComponent(key), { headers: hd })
      .then(r => r.ok ? r.json() : Promise.reject(r.status))
      .then(rows => this.profKey(this.state.name, this.state.agentId).then(nowKey => {
        if (nowKey !== key) return;
        const cur = this.state;
        if (rows.length) {
          const p = rows[0];
          this.setState({ xp: p.xp, badges: p.badges || [], role: p.role || cur.role, progName: key, name: cid ? p.display_name : cur.name,
            profMsg: '👋 Welcome back, ' + p.display_name + '. Level ' + lvlOf(p.xp) + ' · ' + p.xp + ' XP loaded.' });
          this.save({ xp: p.xp, badges: p.badges || [], role: p.role || cur.role, progName: key, name: cid ? p.display_name : cur.name });
        } else {
          const fresh = cur.progName && cur.progName !== key;
          const xp = fresh ? 0 : cur.xp, badges = fresh ? [] : cur.badges;
          const who = cid ? 'your TDIS number' : 'the name "' + String(name).trim() + '"';
          this.setState({ xp, badges, progName: key, profMsg: '🆕 New agent. Your progress will be saved under ' + who + (cid ? '.' : '. Type it exactly the same way next time.') });
          this.save({ xp, badges, progName: key });
          this.saveProfile(name, id, xp, badges);
        }
      })))
      .catch(() => this.setState({ profMsg: '⚠️ Could not reach the saved-progress service. Progress is kept on this device for now.' }));
  }
  saveProfile(name, id, xp, badges) {
    const c = this.remoteCfg();
    if (!c || !(String(name || '').trim())) return Promise.resolve();
    return this.profKey(name, id).then(key => key ? fetch(c.supabaseUrl + '/rest/v1/profiles?on_conflict=name_key', { method: 'POST', headers: { apikey: c.supabaseKey, Authorization: 'Bearer ' + c.supabaseKey, 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=minimal' },
      body: JSON.stringify({ name_key: key, display_name: String(name).trim().slice(0, 20), xp, badges, role: this.state.role }) }) : null).catch(() => {});
  }
  componentWillUnmount() { clearInterval(this.timer); clearInterval(this.counter); }
  save(extra) {
    const s = Object.assign({}, this.state, extra || {});
    try { window.localStorage.setItem(KEY, JSON.stringify({ name: s.name, xp: s.xp, badges: s.badges, board: s.board, timerOn: s.timerOn, hard: s.hard, muted: s.muted, role: s.role, progName: s.progName, agentId: s.agentId, daily: s.daily, gift: s.gift, xmas: s.xmas })); } catch (e) {}
  }
  applyTheme() {
    document.documentElement.classList.toggle('xmas', !!this.state.xmas); window.__xmas = !!this.state.xmas;
    if (!this.snowEl) {
      const el = document.createElement('div'); el.className = 'snow'; el.setAttribute('aria-hidden', 'true');
      for (let i = 0; i < 46; i++) { const f = document.createElement('i'); f.textContent = i % 5 === 0 ? '❄' : '•'; f.style.cssText = 'left:' + (Math.random() * 100) + '%;font-size:' + (8 + Math.random() * 14) + 'px;opacity:' + (0.55 + Math.random() * 0.45) + ';animation-duration:' + (7 + Math.random() * 9) + 's;animation-delay:-' + (Math.random() * 14) + 's;--dx:' + (Math.round(Math.random() * 80) - 40) + 'px'; el.appendChild(f); }
      document.body.appendChild(el); this.snowEl = el;
    }
  }
  burst(from) {
    const em = ['🎄', '⭐', '🎁', '❄️', '🔔', '🍪', '🦌'], r = from || { x: window.innerWidth / 2, y: window.innerHeight / 3 };
    for (let i = 0; i < 22; i++) { const e = document.createElement('div'); e.className = 'xmas-burst'; e.textContent = em[i % em.length]; const a = Math.random() * Math.PI * 2, d = 90 + Math.random() * 190;
      e.style.cssText = 'left:' + r.x + 'px;top:' + r.y + 'px;--bx:' + Math.round(Math.cos(a) * d) + 'px;--by:' + Math.round(Math.sin(a) * d - 40) + 'px;--br:' + Math.round(Math.random() * 360 - 180) + 'deg'; document.body.appendChild(e); setTimeout(() => e.remove(), 1700); }
  }
  award(id, msg) {
    const s = this.state; if (s.badges.indexOf(id) >= 0) return false;
    const badges = s.badges.concat([id]), b = BADGES.find(x => x.id === id);
    this.setState({ badges, giftMsg: (msg || s.giftMsg || '') + ' 🏅 New badge: ' + b.n + '!' }); this.save({ badges });
    if (s.name && s.name.trim()) this.saveProfile(s.name, s.agentId, s.xp, badges);
    return true;
  }
  jingle() { this.beep([[659, 0.1], [659, 0.1], [659, 0.2], [659, 0.1], [659, 0.1], [659, 0.2], [659, 0.1], [784, 0.1], [523, 0.15], [587, 0.1], [659, 0.3]]); }
  beep(seq) {
    if (this.state.muted) return;
    try {
      if (!this.ac) this.ac = new (window.AudioContext || window.webkitAudioContext)();
      const ac = this.ac; let t = ac.currentTime;
      seq.forEach(n => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = n[0];
        g.gain.setValueAtTime(0.07, t); g.gain.exponentialRampToValueAtTime(0.001, t + n[1]); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + n[1]); t += n[1]; });
    } catch (e) {}
  }
  begin(ids, mode, cat) {
    if (!ids.length) return;
    let q = ids.slice();
    if (mode === 'daily') { /* fixed order for everyone */ }
    else if (mode === 'quick') q = shuf(q);
    else q = mixQueue(q);
    const first = CASES.find(c => c.id === q[0]);
    const tMax = tMaxOf(first);
    this.setState({ screen: 'play', mode, cat: cat || '', queue: q, idx: 0, sel: [], done: false, ok: false, timeout: false, score: 0, streak: 0, best: 0, delay: 0,
      hearts: 3, log: [], t: tMax, tMax, lastPts: 0, lastFast: false, fast: 0, retired: false, spotOk: 0, gs: initGame(first) });
    this.beep([[440, 0.08], [660, 0.1]]);
  }
  answer(sel, timeout, forced) {
    const s = this.state;
    const cur = CASES.find(c => c.id === s.queue[s.idx]);
    const norm = sel.map(i => (cur.eq && cur.eq[i] !== undefined ? cur.eq[i] : i)).filter((v, k, a) => a.indexOf(v) === k);
    const ok = !timeout && (forced !== undefined ? !!forced : norm.slice().sort().join(',') === cur.c.slice().sort().join(','));
    const streak = ok ? s.streak + 1 : 0;
    const mult = Math.min(4, 1 + Math.floor(streak / 3));
    const fastHit = ok && s.timerOn && s.t > s.tMax * 0.6;
    const bonus = s.timerOn ? Math.round((s.t / s.tMax) * 50) : 0;
    const pts = ok ? Math.round((100 + bonus) * mult) : 0;
    const lives = s.mode !== 'drill';
    this.setState({ sel, done: true, ok, timeout: !!timeout, streak, best: Math.max(s.best, streak), score: s.score + pts, lastPts: pts, lastFast: fastHit,
      fast: s.fast + (fastHit ? 1 : 0), spotOk: s.spotOk + (ok && cur.spot ? 1 : 0), delay: s.delay + (ok ? 0 : cur.delay), hearts: s.hearts - (!ok && lives ? 1 : 0),
      log: s.log.concat([{ id: cur.id, ok }]) });
    this.beep(ok ? (s.xmas ? [[659, 0.08], [659, 0.08], [659, 0.18]] : [[523, 0.09], [659, 0.09], [784, 0.16]]) : [[220, 0.18], [150, 0.28]]);
  }
  finish() {
    const s = this.state;
    const right = s.log.filter(l => l.ok).length, n = s.log.length;
    const earned = [];
    const add = id => { if (s.badges.indexOf(id) < 0 && earned.indexOf(id) < 0) earned.push(id); };
    if (n > 0) add('first');
    if (n >= 8 && right === n) add('perfect');
    if (s.best >= 6) add('combo');
    if (s.fast >= 5) add('speed');
    if (s.spotOk >= 3) add('eagle');
    if (s.delay === 0 && n >= 5) add('clean');
    if (s.xmas && n >= 8 && right / n >= 0.9) add('nice');
    if (s.mode === 'marathon' && !s.retired && s.hearts > 0 && n === s.queue.length) add('survivor');
    if (s.mode === 'drill' && n >= 4 && right === n) add('pro_' + s.cat);
    let daily = s.daily || { last: '', streak: 0 }, dailyBonus = 0;
    if (s.mode === 'daily' && !s.retired && n >= s.queue.length && daily.last !== dayStr()) { daily = { last: dayStr(), streak: daily.last === yesterdayStr() ? daily.streak + 1 : 1 }; dailyBonus = 30 + Math.min(daily.streak, 7) * 5; }
    const xpGain = Math.round(s.score / 8) + (n > 0 ? 20 : 0) + earned.length * 25 + dailyBonus;
    const xp = s.xp + xpGain;
    const lvlUp = lvlOf(xp) > lvlOf(s.xp);
    const entry = { id: Date.now(), name: s.name.trim() || 'Agent', score: s.score, right, total: s.queue.length, mode: (s.mode === 'shift' ? 'Shift' : s.mode === 'marathon' ? 'Marathon' : s.mode === 'quick' ? 'Lightning' : s.mode === 'daily' ? 'Daily' : 'Drill') + (s.hard ? ' · Hard' : '') + (s.role === 'all' ? '' : ' · ' + ROLES.find(r => r.id === s.role).n) };
    const board = this.bestPerMode(s.board.concat([entry]).map(e => Object.assign({ key: 'name:' + this.nameKey(e.name) }, e)));
    const bm = this.baseMode(entry.mode), mb = this.bestPerPlayer(board.filter(e => this.baseMode(e.mode) === bm));
    const pos = mb.findIndex(e => this.nameKey(e.name) === this.nameKey(entry.name));
    const badges = s.badges.concat(earned);
    const boardMsg = pos >= 0 ? (mb[pos].id === entry.id ? 'New best! You are #' + (pos + 1) + ' on this device\'s ' + bm + ' leaderboard.' : 'Your best ' + bm + ' score is still ' + mb[pos].score + ' (#' + (pos + 1) + ').') : 'Not in the top 10 this time. Beat ' + mb[mb.length - 1].score + ' to get on the ' + bm + ' board.';
    const cols = s.xmas ? ['#c1272d', '#f5c542', '#1f8a5b', '#ffffff', '#0f4d2e', '#e8d9a8'] : ['#e0543c', '#f2b01e', '#1f8a5b', '#3b6fe0', '#7a3fc0', '#ff7aa8'];
    const confetti = Array.from({ length: 40 }, (_, i) => ({ style: 'position:absolute;top:-24px;left:' + (Math.random() * 100) + '%;width:' + (6 + Math.random() * 7) + 'px;height:' + (10 + Math.random() * 8) + 'px;background:' + cols[i % 6] + ';border-radius:2px;animation:fall ' + (2.6 + Math.random() * 2) + 's linear ' + (Math.random() * 1.2) + 's 2 both' }));
    const pc = n ? right / n : 0;
    const tier = s.retired ? 4 : pc >= 0.9 ? 0 : pc >= 0.7 ? 1 : pc >= 0.5 ? 2 : 3;
    this.setState({ screen: 'result', boardTab: bm, shown: 0, confetti, tier, xp, badges, daily, board, newBadges: earned, xpGain, lvlUp, boardMsg, lastEntry: entry.id,
      endLabel: s.retired ? 'SENT FOR RETRAINING' : 'END OF SHIFT' });
    this.save({ xp, badges, board, daily });
    this.postScore(entry);
    if (s.name && s.name.trim()) this.saveProfile(s.name, s.agentId, xp, badges);
    if (s.xmas && !s.retired) this.jingle(); else this.beep(s.retired ? [[300, 0.2], [220, 0.3]] : [[523, 0.1], [659, 0.1], [784, 0.1], [1047, 0.3]]);
  }
  startQuickNow() {
    const s = this.state; let ids = shuf(poolIds(s.role).filter(id => CASES.find(c => c.id === id).quick)); if (ids.length < 5) ids = shuf(CASES.filter(c => c.quick).map(c => c.id)); this.begin(ids.slice(0, 10), 'quick'); 
  }
  startDailyNow() {
    const s = this.state; const seed = dayStr() + '|' + s.role, pool = poolIds(s.role).filter(id => !CASES.find(c => c.id === id).quick), by = {}; pool.forEach(id => { const t = typeOf(CASES.find(c => c.id === id)); (by[t] = by[t] || []).push(id); }); const tys = seedPick(Object.keys(by).map((_, i) => i), Object.keys(by).length, seed).map(i => Object.keys(by).sort()[i]); const q = []; for (let r = 0; q.length < 5 && r < 6; r++) tys.forEach(t => { const pick = seedPick(by[t], by[t].length, seed + t)[r]; if (pick !== undefined && q.length < 5) q.push(pick); }); this.begin(q, 'daily'); 
  }
  curCase() { const s = this.state; return CASES.find(c => c.id === s.queue[s.idx]); }
  gPlace(ii, bi) {
    const s = this.state, c = this.curCase(); if (s.done || !s.gs || !c) return;
    const m = gm(c), place = Object.assign({}, s.gs.place);
    if (m.cap === 1) Object.keys(place).forEach(k => { if (place[k] === bi && +k !== ii) delete place[k]; });
    place[ii] = bi; this.setState({ gs: Object.assign({}, s.gs, { place, hold: null }) });
  }
  gUnplace(ii) {
    const s = this.state; if (s.done || !s.gs) return;
    const place = Object.assign({}, s.gs.place); delete place[ii]; this.setState({ gs: Object.assign({}, s.gs, { place, hold: null }) });
  }
  gSubmit() {
    const s = this.state, c = this.curCase(); if (s.done || !s.gs || !c) return;
    const m = gm(c); if (!m.items.every((_, i) => s.gs.place[i] !== undefined)) return;
    this.answer([], false, m.items.every((it, i) => s.gs.place[i] === it.b));
  }
  gToggleChip(i) {
    const s = this.state, gs = s.gs; if (s.done || !gs) return;
    const sel = gs.sel.indexOf(i) >= 0 ? gs.sel.filter(k => k !== i) : gs.sel.concat([i]);
    this.setState({ gs: Object.assign({}, gs, { sel }) }); this.beep([[520, 0.03]]);
  }
  gCharge() {
    const s = this.state, c = this.curCase(), gs = s.gs; if (s.done || !gs || !c || !gs.sel.length) return;
    const a = gs.sel.slice().sort().join(','), b = c.correct.slice().sort().join(',');
    this.answer([], false, a === b);
  }
  gFlip(ci) {
    const s = this.state, c = this.curCase(), gs = s.gs; if (s.done || !gs || !c || gs.lock || gs.open.indexOf(ci) >= 0 || gs.matched.indexOf(ci) >= 0) return;
    const open = gs.open.concat([ci]);
    if (open.length < 2) { this.setState({ gs: Object.assign({}, gs, { open }) }); this.beep([[440, 0.04]]); return; }
    const a = open[0], b = open[1];
    if (gs.deck[a].p === gs.deck[b].p) {
      const matched = gs.matched.concat([a, b]);
      this.beep([[660, 0.06], [880, 0.08]]);
      this.setState({ gs: Object.assign({}, gs, { open: [], matched }) }, () => { if (matched.length === gs.deck.length) this.answer([], false, gs.miss <= c.pairs.length); });
    } else {
      const idx = s.idx;
      this.beep([[200, 0.1]]);
      this.setState({ gs: Object.assign({}, gs, { open, miss: gs.miss + 1, lock: true }) });
      setTimeout(() => { const st = this.state; if (st.idx === idx && !st.done && st.gs) this.setState({ gs: Object.assign({}, st.gs, { open: [], lock: false }) }); }, 900);
    }
  }
  flag(i) {
    if (this.state.done) return;
    const sel = this.state.sel.slice(); const k = sel.indexOf(i);
    if (k >= 0) sel.splice(k, 1); else sel.push(i);
    this.setState({ sel });
  }
  renderVals() {
    const s = this.state;
    const cur0 = s.queue.length ? CASES.find(c => c.id === s.queue[s.idx]) : null;
    const who = cur0 ? (NAMES[cur0.id] || 'Applicant') : '';
    const cur = cur0 ? Object.assign({}, cur0, { catName: CAT_NAME[cur0.cat], who, initials: who.split(' ').map(w => w.charAt(0)).join('').slice(0, 2).toUpperCase() })
      : { title: '', story: '', q: '', why: '', ref: '', catName: '', multi: false, who: '', initials: '' };
    if (cur0 && s.hard && !s.done) { cur.title = cur0.quick ? '⚡ Quick call' : cur0.logic ? '🧩 Logic puzzle' : cur0.game ? '🎮 Mini-game' : cur0.spot ? '🔍 Document check' : '🧑‍💼 Applicant at your window'; cur.catName = '❔ Situation hidden'; cur.who = 'Walk-in applicant'; }
    const opts = cur0 ? cur0.o.map((t, i) => {
      const picked = s.sel.indexOf(i) >= 0, right = cur0.c.indexOf(i) >= 0;
      let style = BASE + 'background:#fff;border:2px solid #cdc6b0;', tag = '';
      if (s.done) {
        if (right) { style = BASE + 'background:#e3f1e8;border:2px solid #1f6a45;'; tag = '✅ Correct'; }
        else if (picked) { style = BASE + 'background:#f8e3df;border:2px solid #a8321f;'; tag = '❌ Your pick'; }
        else { style = BASE + 'background:#f7f5ee;border:2px solid #e2dcc8;color:#4a5568;'; }
      } else if (picked) { style = BASE + 'background:#e8eef9;border:2px solid #1b3a6b;'; tag = 'Selected'; }
      return { t, letter: 'ABCDEF'.charAt(i), style, tag, hasTag: !!tag,
        pick: () => {
          if (this.state.done) return;
          if (cur0.multi) { const sel = this.state.sel.slice(); const k = sel.indexOf(i); if (k >= 0) sel.splice(k, 1); else sel.push(i); this.setState({ sel }); }
          else this.answer([i], false);
        } };
    }) : [];
    const canon = i => (cur0 && cur0.eq && cur0.eq[i] !== undefined ? cur0.eq[i] : i);
    const docs = cur0 && cur0.docs ? [].concat.apply([], cur0.docs).map(d => ({ t: d.t, bar: d.bar || '#14233f', paper: d.paper || '#fffef9', basis: d.comb ? '1 1 100%' : '1 1 440px', fields: d.f.map(f => {
      if (f.sec) return { isSec: true, isField: false, sec: f.sec, secStyle: f.kind === 'band' ? 'grid-column:span 12;font-size:15px;font-weight:700;letter-spacing:.3px;color:#fff;background:#24558f;padding:9px 12px;text-align:center;margin-top:8px' : f.kind === 'note' ? 'grid-column:span 12;font-size:14px;font-style:italic;color:#2b3445;padding:2px' : 'grid-column:span 12;font-size:15px;font-weight:700;letter-spacing:.3px;color:#fff;background:' + (d.secBg || '#4a5568') + ';padding:6px 12px;border-radius:3px;margin-top:8px' };
      const picked = s.sel.indexOf(f.i) >= 0, bad = cur0.c.indexOf(canon(f.i)) >= 0 && (canon(f.i) === f.i || picked);
      let bg = '#fffef9', bd = '#b8b2a0', tag = '';
      if (s.done) {
        if (bad && picked) { bg = '#e3f1e8'; bd = '#1f6a45'; tag = '✅ Caught'; }
        else if (bad) { bg = '#f8e3df'; bd = '#a8321f'; tag = '⚠️ Missed'; }
        else if (picked) { bg = '#fff3d6'; bd = '#b27300'; tag = '❓ False alarm'; }
      } else if (picked) { bg = '#fde7e2'; bd = '#a8321f'; tag = '🚩 Flagged'; }
      const vs = d.hand ? 'font-family:Caveat,cursive;font-size:26px;line-height:1.1;font-weight:500;color:#12224f' : d.mono ? 'font-family:ui-monospace,Menlo,Consolas,monospace;font-size:16px;font-weight:700;color:#0f1b33' : 'font-size:17px;font-weight:600';
      const nTab = { 12: 34, 9: 26, 8: 22, 6: 16, 5: 13, 4: 12, 3: 10, 2: 3 };
      const nn = f.n || nTab[f.w || 6] || 12, val = String(f.v);
      const isComb = !!d.comb && !f.e && val.length <= nn && val.indexOf('☒') < 0 && val.indexOf('☐') < 0;
      const cells = isComb ? Array.from({ length: nn }, (_, ci) => ({ ch: (val.charAt(ci) || '').toUpperCase(), style: 'flex:1 1 0;min-width:0;max-width:27px;height:32px;box-sizing:border-box;border:1px solid #a8956a;background:#fff;display:flex;align-items:center;justify-content:center;font:700 17px ui-monospace,Menlo,Consolas,monospace;color:#0f1b33' })) : [];
      const fc = f.e && typeof f.e === 'object' ? f.e : null;
      return { isSec: false, isField: true, isComb, isPlain: !isComb, cells, k: f.k, e: fc ? '' : (f.e || ''), hasE: !!f.e && !fc, hasFace: !!fc, fc: fc || {}, eStyle: f.tall && d.comb ? 'width:60px;height:76px;border:2px dashed #8a8678;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:34px;background:#fff' : 'font-size:' + (f.tall ? 48 : 28) + 'px;line-height:1.1', v: f.v, vStyle: vs + ';display:block;min-height:22px', tag, hasTag: !!tag, pick: () => this.flag(f.i),
        style: 'grid-column:span ' + (f.w || 6) + ';' + (f.rows ? 'grid-row:span ' + f.rows + ';' : '') + 'display:flex;flex-direction:column;align-items:flex-start;justify-content:' + (f.tall ? 'center' : 'flex-start') + ';gap:1px;text-align:left;min-height:' + (f.tall ? 130 : 66) + 'px;padding:8px 10px;border-radius:3px;color:#14233f;box-sizing:border-box;border:1.5px solid ' + bd + ';background:' + bg };
    }) })) : [];
    const pool = poolIds(s.role);
    const total = s.queue.length;
    const right = s.log.filter(l => l.ok).length;
    const pct = total ? right / s.log.length : 0;
    let rank = '🌱 Trainee at the window', rankMsg = 'Review the cards below and try again. Every missed case is a delay a real applicant would feel.';
    if (s.retired) { rank = '📚 Sent for retraining'; rankMsg = 'Three misses and your supervisor sent you to refresh the procedures. Review below and jump back in.'; }
    else if (pct >= 0.9) { rank = '🏆 Senior acceptance agent'; rankMsg = 'Clean packets all shift. The specialists would send you flowers.'; }
    else if (pct >= 0.7) { rank = '👏 Reliable counter agent'; rankMsg = 'Solid work. A few gaps would have caused delays, so check the review list.'; }
    else if (pct >= 0.5) { rank = '💪 Agent in training'; rankMsg = 'You catch the basics. Drill the weak categories to bring the delay days down.'; }
    const missed = s.log.filter(l => !l.ok).map(l => { const c = CASES.find(x => x.id === l.id); return { title: c.title, why: c.why, catName: CAT_NAME[c.cat] }; });
    const lastCase = s.idx + 1 >= total;
    const lives = s.mode !== 'drill';
    const level = lvlOf(s.xp), lo = 40 * (level - 1) * (level - 1), hi = 40 * level * level;
    const secs = Math.ceil(s.t / 1000), tp = s.t / s.tMax * 100;
    const tcol = tp > 50 ? '#1f6a45' : tp > 25 ? '#b27300' : '#a8321f';
    const mult = Math.min(4, 1 + Math.floor(s.streak / 3));
    const hero = [art(0, false, '🥇'), art(1, false, '🥈'), art(2, false, '🥉'), art(3, false, '📘'), art(5, true, '📚')][s.tier];
    hero.n = rank; if (s.tier === 4) { hero.svgStyle = ''; hero.emoji = '📚'; }
    const gs = s.gs, isGame = !!(cur0 && cur0.game && gs);
    const isMem = isGame && cur0.game === 'memory', isBuild = isGame && cur0.game === 'build', isSort = isGame && !isMem && !isBuild;
    let gchips = [], gTotal = '$0.00';
    let gtray = [], ggroups = [], gcards = [], gameHint = '', gAllPlaced = false, gMisses = 0;
    if (isSort) {
      const m = gm(cur0);
      const tok = (ii, placed) => {
        const it = m.items[ii], bi = gs.place[ii];
        let bg = '#fff', bd = '#8a8678', tag = '';
        if (s.done && placed) { const good = bi === it.b; bg = good ? '#e3f1e8' : '#f8e3df'; bd = good ? '#1f6a45' : '#a8321f'; tag = good ? ' ✅' : ' ❌ ' + (cur0.game === 'order' ? '(step ' + (it.b + 1) + ')' : '→ ' + (m.buckets[it.b].e || '') + ' ' + m.buckets[it.b].t); }
        else if (gs.hold === ii) { bg = '#e8eef9'; bd = '#1b3a6b'; }
        return { t: it.t + tag, style: 'text-align:left;min-height:44px;padding:8px 12px;border-radius:8px;font-size:15px;color:#14233f;cursor:' + (s.done ? 'default' : 'grab') + ';background:' + bg + ';border:2px solid ' + bd + ';',
          drag: e => { this._drag = ii; if (e && e.dataTransfer) { try { e.dataTransfer.setData('text/plain', String(ii)); } catch (x) {} } },
          pick: () => {
            if (this.state.done) return;
            if (placed) { this.gUnplace(ii); return; }
            if (cur0.game === 'order') { const used = Object.keys(this.state.gs.place).map(k => this.state.gs.place[k]); const free = m.buckets.findIndex((_, k) => used.indexOf(k) < 0); if (free >= 0) this.gPlace(ii, free); }
            else this.setState({ gs: Object.assign({}, this.state.gs, { hold: this.state.gs.hold === ii ? null : ii }) });
          } };
      };
      gtray = gs.order.filter(ii => gs.place[ii] === undefined).map(ii => tok(ii, false));
      ggroups = m.buckets.map((b, bi) => ({
        label: (b.e ? b.e + ' ' : '') + b.t, wide: cur0.game === 'order',
        items: gs.order.filter(ii => gs.place[ii] === bi).map(ii => tok(ii, true)),
        style: 'flex:1 1 ' + (cur0.game === 'order' ? '100%' : '200px') + ';min-height:' + (cur0.game === 'order' ? '52px' : '110px') + ';padding:10px;border-radius:10px;border:2px dashed ' + (gs.hold !== null && !s.done ? '#1b3a6b' : '#8a8678') + ';background:' + (gs.hold !== null && !s.done ? '#eef3fb' : '#faf8f1') + ';display:flex;flex-direction:' + (cur0.game === 'order' ? 'row' : 'column') + ';gap:8px;align-items:' + (cur0.game === 'order' ? 'center' : 'stretch') + ';box-sizing:border-box;',
        pick: () => { const h = this.state.gs && this.state.gs.hold; if (!this.state.done && h !== null && h !== undefined) this.gPlace(h, bi); },
        drop: e => { if (e && e.preventDefault) e.preventDefault(); if (this._drag !== undefined && this._drag !== null && !this.state.done) this.gPlace(this._drag, bi); this._drag = null; } }));
      gAllPlaced = m.items.every((_, i) => gs.place[i] !== undefined);
      gameHint = cur0.game === 'order' ? 'Tap a step to put it in the next free slot (or drag it to a slot). Tap a placed step to take it back. Submit when every slot is filled.'
        : 'Tap an item, then tap the box it belongs in (or drag it there). Tap a placed item to take it back. Submit when everything is placed.';
    }
    if (isBuild) {
      const sum = a => Math.round(a.reduce((t, k) => t + cur0.chips[k].v, 0) * 100) / 100;
      gTotal = '$' + sum(gs.sel).toFixed(2);
      gchips = cur0.chips.map((ch, i) => {
        const on = gs.sel.indexOf(i) >= 0, need = cur0.correct.indexOf(i) >= 0;
        let bg = on ? '#e8eef9' : '#fff', bd = on ? '#1b3a6b' : '#8a8678', tag = on ? ' ✔' : '';
        if (s.done) { if (on && need) { bg = '#e3f1e8'; bd = '#1f6a45'; tag = ' ✅'; } else if (on) { bg = '#f8e3df'; bd = '#a8321f'; tag = ' ❌ not on this bill'; } else if (need) { bg = '#fff3d6'; bd = '#b27300'; tag = ' ⚠️ missed'; } }
        return { t: ch.t + ' · $' + ch.v.toFixed(2) + tag, style: 'min-height:48px;padding:8px 14px;border-radius:24px;font-size:15px;font-weight:600;color:#14233f;background:' + bg + ';border:2px solid ' + bd + ';cursor:pointer;', pick: () => this.gToggleChip(i) };
      });
      gameHint = 'Tap each charge that applies to this customer. Wrong or missing charges mean the bill is wrong.';
    }
    if (isMem) {
      gMisses = gs.miss;
      gcards = gs.deck.map((cd, ci) => {
        const matched = gs.matched.indexOf(ci) >= 0, open = gs.open.indexOf(ci) >= 0 || s.done;
        return { face: open || matched ? cd.t : '❓', style: 'min-height:84px;padding:8px;border-radius:10px;font-size:' + (open || matched ? '15px' : '28px') + ';font-weight:600;text-align:center;border:2px solid ' + (matched ? '#1f6a45' : open ? '#b27300' : '#14233f') + ';background:' + (matched ? '#e3f1e8' : open ? '#fff3d6' : '#1b3a6b') + ';color:' + (open || matched ? '#14233f' : '#fff') + ';cursor:pointer;',
          pick: () => this.gFlip(ci) };
      });
      gameHint = 'Flip two cards at a time and match each pair. ' + gs.matched.length / 2 + ' of ' + cur0.pairs.length + ' matched · ' + gs.miss + ' misses.';
    }
    const mood = s.done ? (s.ok ? '😊 Happy' : s.timeout ? '🚶 Walked away' : '😞 Frustrated') : (!s.timerOn || tp > 50) ? '🙂 Patient' : tp > 25 ? '😐 Waiting' : '😠 Losing patience';
    return {
      isGame, isSort, isMem, isBuild, gchips, gTotal, showCharge: isBuild && !s.done, gameCharge: () => this.gCharge(), gtray, ggroups, gcards, gameHint, hasTray: gtray.length > 0, showGameSubmit: isSort && !s.done, gameOver: e => { if (e && e.preventDefault) e.preventDefault(); },
      gameSubmit: () => this.gSubmit(), trayDrop: e => { if (e && e.preventDefault) e.preventDefault(); if (this._drag !== undefined && this._drag !== null && !this.state.done) this.gUnplace(this._drag); this._drag = null; },
      gameSubmitStyle: 'align-self:flex-start;min-height:48px;padding:0 24px;border-radius:8px;border:0;color:#fff;font-size:16px;font-weight:600;background:' + (gAllPlaced ? '#1b3a6b' : '#8a93a6'),
      docs, hasDocs: docs.length > 0, showMultiHint: !!(cur0 && cur0.multi && !cur0.spot),
      spotHint: 'Tap every field that is wrong or missing, then press Submit. If the packet is clean, submit with nothing flagged.',
      shiftN: Math.min(10, pool.length), roleDesc: ROLES.find(r => r.id === s.role).d,
      roles: ROLES.map(r => ({ e: r.e, n: r.n, d: r.d, check: s.role === r.id ? '✅' : '', count: poolIds(r.id).length, on: s.role === r.id,
        cardStyle: 'text-align:left;border-radius:14px;padding:18px;min-height:44px;box-sizing:border-box;border:3px solid ' + (s.role === r.id ? '#a8321f' : '#cdc6b0') + ';background:' + (s.role === r.id ? '#fbeeea' : '#fff') + ';color:#14233f;box-shadow:0 4px 0 rgba(20,35,63,.12)',
        style: 'min-height:44px;padding:0 14px;border-radius:22px;font-size:15px;font-weight:600;border:2px solid #14233f;background:' + (s.role === r.id ? '#14233f' : '#fff') + ';color:' + (s.role === r.id ? '#fff' : '#14233f'),
        go: () => { this.setState({ role: r.id }); this.save({ role: r.id }); } })),
      hero, showConfetti: s.tier < 3 && !s.retired, confetti: s.confetti, shown: s.shown, mood, faceEmoji: cur0 ? FACES[cur0.id % FACES.length] : '',
      flame: s.streak >= 3 ? '🔥' : '🔹', heartsText: '❤️'.repeat(Math.max(s.hearts, 0)) + '🖤'.repeat(3 - Math.max(s.hearts, 0)),
      isHome: s.screen === 'home', isPlay: s.screen === 'play', isResult: s.screen === 'result', isRef: s.screen === 'ref',
      inPlay: s.screen === 'play', notHome: s.screen !== 'home',
      caseNo: s.idx + 1, total, score: s.score, streak: s.streak, best: s.best, delay: s.delay, right, mult,
      livesOn: lives, hearts: [0, 1, 2].map(i => ({ fill: i < s.hearts ? '#e0543c' : 'none' })), heartsLabel: s.hearts + ' lives left',
      cur, opts, done: s.done, ok: s.ok, lastPts: s.lastPts, lastFast: s.lastFast,
      showSubmit: !!(cur0 && cur0.multi && !s.done),
      cardStyle: 'animation:' + (s.idx % 2 ? 'slideA' : 'slideB') + ' .4s both;' ,
      progStyle: 'height:100%;background:#a8321f;transition:width .4s;width:' + Math.round(((s.idx + (s.done ? 1 : 0)) / Math.max(total, 1)) * 100) + '%',
      timerOn: s.timerOn, secs, timerStyle: 'height:100%;transition:width .25s linear;background:' + tcol + ';width:' + Math.max(tp, 0) + '%' + (tp < 25 && !s.done ? ';animation:blink .6s infinite' : ''),
      avatarStyle: 'flex:none;width:72px;height:72px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:40px;border:3px solid ' + COLORS[(cur0 ? cur0.id : 0) % COLORS.length] + ';background:#f3efe4',
      fbBg: s.ok ? '#e3f1e8' : '#f8e3df', fbColor: s.ok ? '#1f6a45' : '#a8321f',
      fbHead: s.ok ? '✅ Cleared for processing' : s.timeout ? '⏰ The applicant walked away: +' + (cur0 ? cur0.delay : 0) + ' days'       : '❌ Application delayed: +' + (cur0 ? cur0.delay : 0) + ' days',
      stampText: s.ok ? 'APPROVED' : s.timeout ? 'TIME UP' : 'SUSPENDED',
      nextLabel: (lastCase || (lives && s.hearts <= 0)) ? '🏁 Finish shift' : '➡️ Next applicant',
      rank, rankMsg, missed, hasMissed: missed.length > 0, xpGain: s.xpGain, lvlUp: s.lvlUp, endLabel: s.endLabel,
      newBadges: s.newBadges.map(id => { const k = BADGES.findIndex(b => b.id === id); return Object.assign({}, BADGES[k], art(k, false, BEMOJI[id])); }), hasNew: s.newBadges.length > 0, boardMsg: s.boardMsg,
      name: s.name, xp: s.xp, level, levelTitle: lvlName(level), nextLevel: level + 1, xpToNext: hi - s.xp,
      xpBar: 'height:100%;background:#a8321f;transition:width .6s;width:' + Math.round(((s.xp - lo) / (hi - lo)) * 100) + '%',
      levels: LEVELS.map((nm, i) => { const n = i + 1, need = 40 * i * i, cur = level === n || (n === LEVELS.length && level > n), done = s.xp >= need;
        return { n: n === LEVELS.length && level > n ? n + '+' : n, name: nm, need: need + ' XP', mark: cur ? '👉' : done ? '✅' : '🔒',
          style: 'display:flex;justify-content:space-between;gap:8px;font-size:14px;padding:6px 10px;border-radius:6px;border:2px solid ' + (cur ? '#a8321f' : done ? '#1f6a45' : '#cdc6b0') + ';background:' + (cur ? '#fde7e2' : done ? '#e3f1e8' : '#fff') + ';color:#14233f' }; }),
      allCount: pool.length, hardOn: s.hard, muteLabel: s.muted ? '🔇 Sound off' : '🔊 Sound on',
      badges: BADGES.filter(b => !b.hol || s.xmas || s.badges.indexOf(b.id) >= 0).map((b) => { const e = s.badges.indexOf(b.id) >= 0, k = BADGES.indexOf(b), red = s.xmas && (b.hol || k % 2 === 0);
        return Object.assign({ n: (b.hol ? '🎄 ' : '') + b.n, d: b.d, status: e ? (b.hol ? '🎁 Earned' : '✨ Earned') : '🔒 Locked',
          style: 'border-radius:8px;padding:10px 12px;border:2px solid ' + (e ? (red ? '#c1272d' : '#1f6a45') : '#cdc6b0') + ';background:' + (e ? (red ? '#fdeeec' : '#e3f1e8') : '#fff') + ';color:' + (e ? '#14233f' : '#4a5568') }, art(k, !e, BEMOJI[b.id])); }),
      badgeCount: s.badges.length, badgeTotal: BADGES.filter(b => !b.hol || s.xmas || s.badges.indexOf(b.id) >= 0).length,
      board: this.bestPerPlayer((this.remoteCfg() && s.rboard ? s.rboard : s.board).filter(e => this.baseMode(e.mode) === (s.boardTab || 'Shift')).map(e => Object.assign({}, e, { key: e.key || ('name:' + this.nameKey(e.name)) }))).map((e, i) => ({ pos: (s.xmas ? ['🎅', '🎄', '🎁'] : ['🥇', '🥈', '🥉'])[i] || String(i + 1), name: e.name, you: this.nameKey(e.name) === this.nameKey(s.name) && !!this.nameKey(s.name), score: e.score, right: e.right, total: e.total, mode: String(e.mode || '').split(' · ').slice(1).join(' · '),
        style: 'display:flex;gap:8px;align-items:center;padding:8px 12px;border-radius:8px;border:2px solid ' + (this.nameKey(e.name) === this.nameKey(s.name) && this.nameKey(s.name) ? '#a8321f' : '#cdc6b0') + ';background:' + (this.nameKey(e.name) === this.nameKey(s.name) && this.nameKey(s.name) ? '#fbeeea' : '#fff') + (s.xmas ? ';border-left:7px solid ' + (i % 2 ? '#1f6a45' : '#c1272d') : '') })),
      boardTabs: ['Shift', 'Lightning', 'Daily', 'Marathon', 'Drill'].map(m => { const on = (s.boardTab || 'Shift') === m; return { n: ({ Shift: '🕘 Shift', Lightning: '⚡ Lightning', Daily: '📅 Daily', Marathon: '🏃 Marathon', Drill: '🎯 Drill' })[m], on, go: () => this.setState({ boardTab: m }),
        style: 'min-height:40px;padding:0 12px;border-radius:20px;font-size:14px;font-weight:600;cursor:pointer;border:2px solid #14233f;background:' + (on ? '#14233f' : '#fff') + ';color:' + (on ? '#fff' : '#14233f') }; }),
      boardTitle: s.xmas ? '🎄 Santa\'s Nice List' : '🏆 Leaderboard',
      boardTabName: s.boardTab || 'Shift',
      refreshBoard: () => this.fetchBoard(), boardAgo: s.boardAt ? 'Updated ' + new Date(s.boardAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '',
      emptyText: this.remoteCfg() && !s.rboard ? (s.rerr ? 'Could not reach the shared leaderboard. Press Refresh to try again.' : 'Loading scores…') : 'No ' + (s.boardTab || 'Shift') + ' scores yet. Play one to get on this board.',
      noBoard: (this.remoteCfg() && s.rboard ? s.rboard : s.board).filter(e => this.baseMode(e.mode) === (s.boardTab || 'Shift')).length === 0,
      profMsg: s.profMsg || '', agentId: s.agentId || '',
      boardNote: this.remoteCfg() ? (s.rerr ? 'Shared leaderboard unavailable right now. Your score is still kept in this browser.' : 'Shared leaderboard: scores from everyone using this link.') : 'Scores are saved in this browser on this device.',
      allCases: CASES.map(c => ({ title: c.title, why: c.why, catName: CAT_NAME[c.cat] })),
      cats: CATS.map(c => ({ e: c.e, n: c.n, d: c.d, count: poolIds(s.role, c.id).length, go: () => this.begin(poolIds(s.role, c.id), 'drill', c.id) })),
      step1: s.step === 1, step2: s.step === 2, step3: s.step === 3, roleName: ROLES.find(r => r.id === s.role).n,
      step1Next: (s.name && s.name.trim()) ? 'Next: choose your role →' : 'Continue without a name →',
      steps: [['Sign in', s.step > 1 ? '✓' : '1'], ['Your role', s.step > 2 ? '✓' : '2'], ['Start playing', '3']].map((x, i) => { const n = i + 1, on = s.step === n, past = s.step > n;
        return { n, label: x[0], mark: x[1], cur: on ? 'step' : 'false', go: () => this.setState({ step: n }),
          style: 'flex:1;background:transparent;border:0;padding:6px 4px;display:flex;flex-direction:column;align-items:center;gap:8px;color:#14233f;position:relative;min-height:44px;box-shadow:none;' + (on ? '' : 'opacity:.75;'),
          dot: 'width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px;box-sizing:border-box;border:3px solid ' + (on ? '#a8321f' : past ? '#1f6a45' : '#8a8678') + ';background:' + (on ? '#a8321f' : past ? '#1f6a45' : '#fff') + ';color:' + (on || past ? '#fff' : '#4a5568') }; }),
      stepNext: () => this.setState({ step: Math.min(3, this.state.step + 1) }), stepBack: () => this.setState({ step: Math.max(1, this.state.step - 1) }),
      initials: (s.name.trim().split(/\s+/).map(w => w.charAt(0)).join('').slice(0, 2) || '?').toUpperCase(), displayName: s.name.trim() || 'New agent',
      avStyle: 'width:84px;height:84px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:\'Space Grotesk\',sans-serif;font-weight:700;font-size:32px;color:#fff;border:4px solid #e8d9a8;box-sizing:border-box;background:' + ['#1b3a6b', '#a8321f', '#1f6a45', '#6a3d8f', '#8a5a00', '#0f6b7a', '#14233f'][Math.min(level - 1, 6)],
      nextTitle: lvlName(level + 1),
      profLabel: /^Welcome/.test(s.profMsg || '') ? '✔ PROGRESS LOADED' : /^New agent/.test(s.profMsg || '') ? '● NEW AGENT' : (s.profMsg ? '● CHECK ID' : '● NOT SAVED YET'),
      profStyle: 'font-size:11px;letter-spacing:1px;padding:3px 9px;border-radius:10px;color:#fff;background:' + (/^Welcome/.test(s.profMsg || '') ? '#1f6a45' : /^New agent/.test(s.profMsg || '') ? '#1b3a6b' : s.profMsg ? '#a8321f' : '#6b7280'),
      hasStreak: !!(s.daily && s.daily.streak), streakN: s.daily ? s.daily.streak : 0,
      timerStyle2: 'min-height:48px;display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600;border:2px solid ' + (s.timerOn ? '#1f6a45' : '#cdc6b0') + ';background:' + (s.timerOn ? '#e3f1e8' : '#fff') + ';border-radius:10px;padding:0 14px;box-sizing:border-box;cursor:pointer',
      hardStyle: 'min-height:48px;display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600;border:2px solid ' + (s.hard ? '#a8321f' : '#cdc6b0') + ';background:' + (s.hard ? '#fbe9e5' : '#fff') + ';border-radius:10px;padding:0 14px;box-sizing:border-box;cursor:pointer',
      formats: ['🔘 Multiple choice', '🔍 Document check', '🧲 Drag and drop', '🔢 Put in order', '🧠 Memory match', '💳 Cashier register', '🧩 Logic', '⚡ True or false'],
      modes: [
        { e: '🚀', t: 'Full shift', d: 'Ten mixed cases from every format. The classic.', meta: Math.min(10, pool.length) + ' cases · 3 lives', go: () => this.begin(mixQueue(poolIds(s.role), 10), 'shift'),
          style: 'text-align:left;border-radius:14px;padding:16px;border:2px solid #7a2416;background:#a8321f;color:#fff;box-shadow:0 5px 0 rgba(20,35,63,.2);animation:glow 2.4s infinite;min-height:44px' },
        { e: '📅', t: s.daily && s.daily.last === dayStr() ? 'Daily challenge ✅' : 'Daily challenge', d: s.daily && s.daily.last === dayStr() ? 'Done today. Come back tomorrow to keep your streak.' : 'Five cases, the same for everyone today. Keep a streak.', meta: s.daily && s.daily.streak ? '🔥 ' + s.daily.streak + '-day streak' : '5 cases · bonus XP', go: () => this.startDailyNow(),
          style: 'text-align:left;border-radius:14px;padding:16px;border:2px solid #1f6a45;background:#fff;color:#14233f;box-shadow:0 5px 0 rgba(31,106,69,.25);min-height:44px' },
        { e: '⚡', t: 'Lightning round', d: 'True or false, fast. Twelve seconds each.', meta: '10 statements · 3 lives', go: () => this.startQuickNow(),
          style: 'text-align:left;border-radius:14px;padding:16px;border:2px solid #8a5a00;background:#fff;color:#14233f;box-shadow:0 5px 0 rgba(138,90,0,.25);min-height:44px' },
        { e: '🏃', t: 'Marathon', d: 'Every case for your role, formats mixed. How far can you get?', meta: pool.length + ' cases · 3 lives', go: () => this.begin(poolIds(s.role), 'marathon'),
          style: 'text-align:left;border-radius:14px;padding:16px;border:2px solid #1b3a6b;background:#fff;color:#14233f;box-shadow:0 5px 0 rgba(27,58,107,.25);min-height:44px' }
      ],
      startQuick: () => this.startQuickNow(),
      startDaily: () => this.startDailyNow(),
      dailyLabel: (s.daily && s.daily.last === dayStr() ? '✅ Daily challenge done today' : '📅 Daily challenge · 5 cases, same for everyone') + ((s.daily && s.daily.streak) ? ' · 🔥 ' + s.daily.streak + '-day streak' : ''),
      startShift: () => this.begin(mixQueue(poolIds(s.role), 10), 'shift'),
      startMarathon: () => this.begin(poolIds(s.role), 'marathon'),
      again: () => {
        if (s.mode === 'drill') this.begin(poolIds(s.role, s.cat), 'drill', s.cat);
        else if (s.mode === 'marathon') this.begin(poolIds(s.role), 'marathon');
        else this.begin(mixQueue(poolIds(s.role), 10), 'shift');
      },
      setName: e => { const v = e && e.target ? e.target.value : ''; this.setState({ name: v, profMsg: this.remoteCfg() && v.trim() ? 'Checking for saved progress…' : '' }); this.save({ name: v }); clearTimeout(this.nameTimer); this.nameTimer = setTimeout(() => this.syncProfile(this.state.name, this.state.agentId), 900); },
      setAgentId: e => { const v = this.cleanId(e && e.target ? e.target.value : ''); this.setState({ agentId: v, profMsg: this.remoteCfg() && v ? 'Checking for saved progress…' : '' }); this.save({ agentId: v }); clearTimeout(this.nameTimer); this.nameTimer = setTimeout(() => this.syncProfile(this.state.name, this.state.agentId), 900); },
      toggleTimer: () => { const v = !this.state.timerOn; this.setState({ timerOn: v }); this.save({ timerOn: v }); },
      toggleHard: () => { const v = !this.state.hard; this.setState({ hard: v }); this.save({ hard: v }); },
      xmasOn: !!s.xmas, xmasDays: xmasLabel(), giftReady: !!s.xmas && s.gift !== dayStr(), giftMsg: s.giftMsg || '',
      xmasStyle: 'min-height:48px;display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600;border:2px solid ' + (s.xmas ? '#c1272d' : '#cdc6b0') + ';border-radius:10px;padding:0 14px;background:' + (s.xmas ? '#fbeeea' : '#fff') + ';color:#14233f;cursor:pointer',
      toggleXmas: () => { const v = !this.state.xmas; this.setState({ xmas: v }); this.applyTheme(); this.save({ xmas: v }); if (v) { this.jingle(); this.burst(); } },
      ring: (e) => { this._bells = (this._bells || 0) + 1; if (this._bells >= 5) this.award('bells', 'Ding dong! ' + this.state.giftMsg); const r = e && e.currentTarget && e.currentTarget.getBoundingClientRect ? e.currentTarget.getBoundingClientRect() : null; this.jingle(); this.burst(r ? { x: r.left + r.width / 2, y: r.bottom } : null); },
      openGift: (e) => { const r = e && e.currentTarget && e.currentTarget.getBoundingClientRect ? e.currentTarget.getBoundingClientRect() : null, n = 15 + Math.floor(Math.random() * 26), xp = this.state.xp + n;
        this.setState({ xp, gift: dayStr(), giftMsg: '🎅 Ho ho ho! Santa left you +' + n + ' XP. Come back tomorrow for another gift.' }); this.save({ xp, gift: dayStr() }); this.award('santa'); this.jingle(); this.burst(r ? { x: r.left + 60, y: r.top + 30 } : null);
        if (this.state.name && this.state.name.trim()) this.saveProfile(this.state.name, this.state.agentId, xp, this.state.badges); },
      toggleMute: () => { const v = !this.state.muted; this.setState({ muted: v }); this.save({ muted: v }); },
      openRef: () => this.setState({ screen: 'ref' }),
      goHome: () => { this.setState({ screen: 'home', giftMsg: '' }); this.fetchBoard(); },
      submit: () => { const st = this.state; const cu = CASES.find(c => c.id === st.queue[st.idx]); if (!st.done && (st.sel.length || (cu && cu.spot))) this.answer(st.sel, false); },
      next: () => {
        const st = this.state;
        const dead = st.mode !== 'drill' && st.hearts <= 0;
        if (dead || st.idx + 1 >= st.queue.length) {
          if (dead) this.setState({ retired: true }, () => this.finish()); else this.finish();
        } else {
          const nc = CASES.find(c => c.id === st.queue[st.idx + 1]);
          const tMax = tMaxOf(nc);
          this.setState({ idx: st.idx + 1, sel: [], done: false, ok: false, timeout: false, t: tMax, tMax, gs: initGame(nc) });
          this.beep([[392, 0.06]]);
        }
      }
    };
  }
}
window.__Component = Component;
