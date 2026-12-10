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
    o: ['Process it as routine service with no expedite fee', 'Add the $60 expedite fee so she gets it faster', 'Send her to an urgent passport agency appointment', 'Tell her she must wait until she has a trip planned'],
    c: [0], why: 'Choosing the commemorative design is not a reason to expedite. With no travel coming up, routine service is correct and the $60 expedite fee is optional, not required. Do not charge it by default.', ref: U + 'how-apply/fees.html' },
  { id: 2, cat: 'svc', delay: 10, title: 'Flying to Lisbon in 10 days',
    story: 'Daniel has a flight booked in 10 days and has no passport. He wants to hand in his application today and hopes it arrives in time.',
    q: 'What is the right advice?',
    o: ['Take it as routine, it usually arrives in time', 'Add the $60 expedite fee and mail it from the acceptance facility, that is enough', 'Explain that travel within 14 days calls for an in-person appointment at a passport agency, and expedite alone is not the safe plan', 'Tell him nothing can be done'],
    c: [2], why: 'Urgent travel (within 14 calendar days) is handled by an in-person appointment at a passport agency or center. The State Department does not recommend mailing or using an acceptance facility when travel is less than 2 to 3 weeks away. Expedite adds $60 but does not guarantee arrival in time.', ref: U + 'get-fast.html' },
  { id: 3, cat: 'svc', delay: 5, title: 'Trip in six weeks',
    story: 'Priya travels to Mexico in about six weeks. She asks whether she needs an urgent appointment.',
    q: 'What do you tell her?',
    o: ['Book her an urgent agency appointment', 'Routine is fine, but offer the optional $60 expedite fee if she wants faster processing', 'Tell her expedite is mandatory', 'Refuse her application until closer to travel'],
    c: [1], why: 'Travel six weeks away is outside the 14-day urgent window, so no urgent appointment is needed. Expedite service ($60 extra) is simply an option she can choose for faster processing. Let the applicant decide.', ref: U + 'how-apply/fees.html' },
  { id: 4, cat: 'svc', delay: 7, title: 'Needs a foreign visa',
    story: 'Omar leaves in 24 days and needs a foreign visa before he can board. He asks if he qualifies for an urgent appointment.',
    q: 'What applies here?',
    o: ['No, urgent appointments are only within 14 days, always', 'Yes, travel within 28 days that needs a foreign visa can qualify for an in-person agency appointment', 'Yes, but only if he pays by mail', 'Only if he has already been denied a visa'],
    c: [1], why: 'The urgent window is 14 days, extended to 28 days when a foreign visa is needed. He can book an in-person appointment at a passport agency, with proof of travel.', ref: U + 'get-fast.html' },
  { id: 5, cat: 'photo', delay: 8, title: 'The reused photo',
    story: 'Linda brings a photo and says she used the same one from her last passport application. The print date on the back is from two years ago.',
    q: 'What do you do with the photo?',
    o: ['Accept it, it is the same person', 'Accept it and note it for the specialist', 'Do not accept it, a new photo taken within the last 6 months is required', 'Accept it if she signs the form'],
    c: [2], why: 'The photo must be recent, taken within the last 6 months, and show your current appearance. A reused older photo causes the application to be suspended while the applicant sends a new one.', ref: U + 'how-apply/photos.html' },
  { id: 6, cat: 'photo', delay: 8, title: 'Glasses in the photo',
    story: 'Tom wears his glasses in the photo and says he always wears them. He has no medical note.',
    q: 'Your decision?',
    o: ['Accept, glasses are fine if there is no glare', 'Do not accept, glasses are not allowed. A new photo without glasses is needed, unless a signed medical statement says they cannot be removed', 'Accept and ask him to write the reason on the application', 'Ask for a photo with tinted lenses'],
    c: [1], why: 'Glasses are not allowed in passport photos. The only exception is when they cannot be removed for a medical reason, which needs a signed statement from a medical professional. Catch this at the counter or the application is suspended.', ref: U + 'how-apply/photos.html' },
  { id: 7, cat: 'photo', delay: 7, title: 'Head covering, no statement',
    story: 'Amina wears a head covering for religious reasons in her photo. Her whole face is visible. She did not bring any statement.',
    q: 'What do you do?',
    o: ['Accept the photo as is, her face is visible', 'Reject the photo, head coverings are never allowed', 'Have her sign a statement that the covering is worn daily for religious reasons and attach it to the application', 'Tell her to mail the statement later'],
    c: [2], why: 'A head covering is allowed only for religious or medical reasons, and needs a signed statement saying it is worn daily for that reason (a medical one from a doctor). The face must still be fully visible from chin to forehead. Collect it before submitting, so the application is not suspended.', ref: U + 'how-apply/photos.html' },
  { id: 8, cat: 'photo', delay: 6, title: 'Printed at home',
    story: 'Carlos hands you a 2x2 photo printed on plain office paper. There is a visible shadow on the left side of his face.',
    q: 'Spot every problem. Select all that apply.',
    multi: true,
    o: ['Plain copy paper is not acceptable, it must be on photo-quality paper', 'Shadows on the face are not acceptable', 'Size 2x2 inches is correct, so the photo is fine', 'It is fine because the background looks white'],
    c: [0, 1], why: 'Photos must be printed on matte or glossy photo-quality paper, with no shadows on the face or behind the head. The 2x2 size is only one of the requirements, so a correct size does not make the photo acceptable.', ref: U + 'how-apply/photos.html' },
  { id: 9, cat: 'id', delay: 9, title: 'Driver license at the window',
    story: 'Jessica gives you her driver license as her primary ID. She does not have any photocopies with her.',
    q: 'Select all the right steps.',
    multi: true,
    o: ['Photocopy the front and back of the ID on one side of a single sheet of plain white 8.5 x 11 paper', 'Return the original ID to the applicant after checking it', 'Photocopy only the front of the license', 'Keep the original ID and attach it to the application', 'Skip the photocopy because you already looked at the ID'],
    c: [0, 1], why: 'Applicants must submit a photocopy of the front and back of the ID, on one side of plain white paper. Without it the specialist cannot verify identity and the application is delayed. The original ID stays with the applicant.', ref: U + 'need-passport/apply-in-person.html' },
  { id: 10, cat: 'id', delay: 6, title: 'The copy that was forgotten',
    story: 'You are about to seal Rosa\'s packet and notice there is no photocopy of her ID in it. She is still at your window.',
    q: 'What is the best move?',
    o: ['Let it go, the specialist can look at her signature', 'Make the front and back copy now, check the original, and attach it before the application leaves', 'Ask her to mail a copy later', 'Write the license number on the form instead'],
    c: [1], why: 'Fix gaps before the packet is sent. A missing ID copy means the specialist has to contact the applicant or suspend the case. The check at the counter is the cheapest place to catch it.', ref: U + 'need-passport/apply-in-person.html' },
  { id: 11, cat: 'info', delay: 9, title: 'No Social Security number',
    story: 'Ken left the SSN field blank because he does not remember it and has no card on him.',
    q: 'What should you do?',
    o: ['Leave it blank, the specialist can find it', 'Write in zeros', 'Stop and have him complete the SSN, or if he truly has none, the required statement, before accepting', 'Take the application and ask him to call later'],
    c: [2], why: 'An SSN is required on the application. If the applicant has never been issued one, a signed statement is needed and a fee may apply. A blank SSN delays the whole case.', ref: U + 'need-passport/apply-in-person.html' },
  { id: 12, cat: 'info', delay: 10, title: 'Different names on documents',
    story: 'Her driver license reads "Maria Lopez-Ruiz". Her birth certificate reads "Maria Lopez". She mentions she got married a few years ago.',
    q: 'What do you collect?',
    o: ['Nothing extra, the names are similar enough', 'The marriage certificate as proof of the name change, original plus a photocopy', 'A new photo with her married name', 'Only a signed note explaining the difference'],
    c: [1], why: 'When the name on the application differs from the citizenship evidence, the applicant needs a legal name change document, such as a marriage certificate or court order. Submit the original and a photocopy so the specialist can connect the names.', ref: U + 'need-passport/apply-in-person.html' },
  { id: 13, cat: 'info', delay: 4, title: 'No phone number',
    story: 'The applicant left the phone number and email fields empty because they do not like getting calls.',
    q: 'What do you tell them?',
    o: ['Fine, no one needs to contact them', 'Explain the specialist may need to reach them about a problem, and complete the contact fields', 'Use the acceptance facility phone number', 'Write N/A'],
    c: [1], why: 'A complete phone number and email are how the specialist reaches an applicant about a missing item. With no way to reach them, a small problem can become a long delay.', ref: U + 'need-passport/apply-in-person.html' },
  { id: 14, cat: 'info', delay: 12, title: 'Child with one parent',
    story: 'A mother arrives with her 12-year-old to apply for a passport. The father is not present and has not signed anything.',
    q: 'What is needed?',
    o: ['Her signature is enough', 'Both parents must appear in person, or the absent parent must sign the notarized statement of consent (form DS-3053) with a photocopy of that parent\'s ID', 'Mail the application and let the father sign later', 'Call the father on speaker'],
    c: [1], why: 'For applicants under 16, both parents or guardians must consent. If one cannot appear, a notarized DS-3053 with a copy of their ID is the extra form that prevents suspension.', ref: U + 'need-passport/under-16.html' },
  { id: 15, cat: 'info', delay: 8, title: 'Stolen passport',
    story: 'Sam says his passport was stolen last month and wants to replace it.',
    q: 'Which extra form is needed?',
    o: ['None, treat it as a renewal', 'DS-64 (statement regarding lost or stolen passport) together with the DS-11 in person', 'A police report only', 'DS-82 by mail'],
    c: [1], why: 'A lost or stolen passport cannot be renewed by mail. The applicant applies in person with the DS-11 and also submits the DS-64 statement.', ref: U + 'have-passport/lost-stolen.html' },
  { id: 16, cat: 'orig', delay: 10, title: 'Only a copy of the birth certificate',
    story: 'Nina brings a photocopy of her birth certificate and says the original is in a safe at home.',
    q: 'Can you accept this as citizenship evidence?',
    o: ['Yes, a clear copy is acceptable', 'No, original or certified evidence is required, plus a photocopy of it', 'Yes if she signs that it is genuine', 'Yes, take a photo of it with your phone'],
    c: [1], why: 'Citizenship evidence such as a birth certificate must be the original or a certified copy with a registrar seal. A photocopy alone is never accepted, and the case will be suspended while the applicant finds the original.', ref: U + 'need-passport/apply-in-person.html' },
  { id: 17, cat: 'orig', delay: 7, title: 'Handing over the original',
    story: 'Ahmed gives you his certified birth certificate and marriage certificate. He asks if he gets them back at the counter.',
    q: 'Select the right actions.',
    multi: true,
    o: ['Photocopy each document on one side of a plain 8.5 x 11 sheet', 'Record in your log which original documents were collected', 'Tell him the originals go with the application and are mailed back separately from the passport', 'Give them back after copying, the copy is enough', 'Say nothing, he will find out later'],
    c: [0, 1, 2], why: 'Originals travel with the application so the specialist can verify them. Keep a record of what was collected, and set expectations: documents come back in a separate mailing, usually not at the same time as the passport.', ref: U + 'need-passport/apply-in-person.html' },
  { id: 18, cat: 'orig', delay: 9, title: 'Naturalization certificate',
    story: 'Elena is a naturalized citizen. She gives you her naturalization certificate as proof of citizenship.',
    q: 'Which is right?',
    o: ['Return it to her, only birth certificates count', 'Accept the original certificate, record it in the log, and tell her it will be mailed back separately', 'Take a photo of it and return it', 'Ask her to mail it later'],
    c: [1], why: 'A naturalization certificate is valid citizenship evidence. Submit the original with the application, log it so nothing is lost, and tell the applicant about the separate return.', ref: U + 'need-passport/apply-in-person.html' },
  { id: 19, cat: 'svc', delay: 6, title: 'Passport card for a flight',
    story: "Grace is flying to Paris next month. To save money she asks for the passport card only, instead of the book.",
    q: "What do you explain?",
    o: ["The card is fine, it works for any international travel", "The passport card is only for land and sea entry from Canada, Mexico, the Caribbean and Bermuda, so she needs the passport book to fly", "The card is only for children", "She must buy both, there is no option for the book alone"],
    c: [1], why: "The passport card cannot be used for international air travel. If she flies abroad she needs the passport book (she may choose to add the card as well).", ref: U + 'how-apply/fees.html' },
  { id: 20, cat: 'svc', delay: 8, title: 'Renew by mail?',
    story: "Hector wants to renew by mail. His current passport was issued when he was 14 years old. It has not expired yet.",
    q: "Is he eligible to renew by mail?",
    o: ["Yes, as long as it has not expired", "No, a passport issued before age 16 cannot be renewed by mail. He applies in person with a DS-11", "Yes, if he adds the expedite fee", "No, he can never renew"],
    c: [1], why: "Mail renewal requires the passport to have been issued when the applicant was 16 or older. A passport issued at 14 means a new DS-11 application in person, with all of the usual evidence and a photo.", ref: U + 'have-passport/renew.html' },
  { id: 21, cat: 'svc', delay: 7, title: 'The 20-year-old passport',
    story: "Walter's last passport was issued 20 years ago. He wants to just \"renew\" and brought only the old book and a new photo.",
    q: "What is the right path?",
    o: ["Accept it as a renewal by mail", "A passport issued more than 15 years ago cannot be renewed. Treat it as a new DS-11 in person, with ID, citizenship evidence and photocopies", "Accept it as renewal if he pays expedite", "Tell him to ask a specialist by phone"],
    c: [1], why: "Mail renewal is only for passports issued within the last 15 years. Older ones need a new in-person DS-11 application. Bring the old passport too: it is submitted with the application.", ref: U + 'have-passport/renew.html' },
  { id: 22, cat: 'pay', delay: 5, title: 'Two payments, one check',
    story: "Beatrice offers a single personal check to cover everything: the passport application fee and the acceptance facility fee.",
    q: "What do you do?",
    o: ["Accept it, the specialist will split it", "Explain that the counter takes credit cards only (no checks or money orders), and that the application fee and the execution fee are two separate payments", "Take the check and hold it until she brings a money order", "Send the check to the Department of State with the packet"],
    c: [1], why: "The counter no longer accepts checks, money orders or cash: card payments only. The application fee (to the Department of State) and the execution fee (to the acceptance facility) are separate payments, never one combined payment.", ref: U + 'how-apply/fees.html' },
  { id: 23, cat: 'photo', delay: 6, title: 'Eyes half closed',
    story: "In Paulo's photo he is squinting and tilting his head. His mouth is slightly open as he talks.",
    q: "Your decision?",
    o: ["Accept, it is clearly him", "Reject: a new photo is needed with a neutral expression or natural smile, both eyes open, facing the camera straight on", "Accept if he signs it", "Accept it for a child but not for an adult"],
    c: [1], why: "Photos must show a neutral expression or a natural smile, both eyes open, facing the camera directly. A tilted head or half-closed eyes is a common reason for suspending the application.", ref: U + 'how-apply/photos.html' },
  { id: 24, cat: 'photo', delay: 8, title: 'The filtered selfie',
    story: "Sofia printed a selfie she took on her phone. The skin looks very smooth, and the background has been swapped to white by an app.",
    q: "What do you do?",
    o: ["Accept, the background is white", "Reject: selfies and digitally altered or filtered photos are not allowed", "Accept and write a note for the specialist", "Accept if it is on photo paper"],
    c: [1], why: "Selfies and photos altered with filters or editing apps are not acceptable. A normal photo that shows the natural appearance is required.", ref: U + 'how-apply/photos.html' },
  { id: 25, cat: 'photo', delay: 6, title: 'Baby photo with a helping hand',
    story: "Ana brings her 3-month-old's photo. A parent's hand is visible holding the baby up on the left side of the picture.",
    q: "Is it acceptable?",
    o: ["Yes, babies need support", "No: no other person or hand may appear in the photo. Retake with the baby on a plain white sheet", "Yes, if the hand is small", "No, babies do not need photos"],
    c: [1], why: "Nobody else (including a hand) may be in the photo. For infants, lay the baby on a plain white sheet and photograph from above. A visible hand will get the photo rejected.", ref: U + 'how-apply/photos.html' },
  { id: 26, cat: 'photo', delay: 6, title: 'Earbuds and a cap',
    story: "Jordan's photo shows him wearing a baseball cap and wireless earbuds.",
    q: "What do you say?",
    o: ["Fine, he looks like himself", "Not acceptable: hats and headphones or wireless devices are not allowed, unless it is a religious or medical head covering with a signed statement", "Fine, if the cap is plain", "Only the earbuds are a problem"],
    c: [1], why: "Hats, headphones and wireless hands-free devices are not allowed. Only a religious or medical head covering is accepted, with a signed statement, and the face must be fully visible.", ref: U + 'how-apply/photos.html' },
  { id: 27, cat: 'photo', delay: 5, title: 'The uncut 4x6 print',
    story: "Mei hands you a 4x6 inch drugstore print that has two photos on it, still uncut.",
    q: "What is needed?",
    o: ["Accept it as is", "Have her cut one photo to exactly 2 x 2 inches, or retake it. The photo must be 2 x 2 inches", "Staple the whole sheet", "Reject because it has two photos"],
    c: [1], why: "The photo must be 2 x 2 inches (51 x 51 mm). An uncut print will not be accepted, so make sure it is trimmed correctly before it goes in the packet.", ref: U + 'how-apply/photos.html' },
  { id: 28, cat: 'id', delay: 9, title: 'Expired driver license',
    story: "Dean's driver license expired three months ago. It is his only photo ID.",
    q: "What do you do?",
    o: ["Accept it, he is obviously the same person", "Do not accept it as primary ID. It must be valid, so ask for another acceptable ID, or the identifying witness route if he has none", "Accept it and photocopy it", "Accept it with the expedite fee"],
    c: [1], why: "Primary ID must be current (not expired) and undamaged. An expired license is not accepted, so look for another valid ID such as a current passport or state ID.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 29, cat: 'id', delay: 10, title: 'No photo ID at all',
    story: "Lucille has no photo ID. She brought a neighbor who has known her for years.",
    q: "What form can solve this?",
    o: ["None, she cannot apply", "DS-71, an affidavit by an identifying witness, signed in front of the acceptance agent, with the witness's valid ID and a photocopy of it", "DS-64", "DS-3053"],
    c: [1], why: "An applicant with no acceptable ID may use an identifying witness who knows them. The witness completes form DS-71 in front of the agent and shows valid ID, with a photocopy for the packet.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 30, cat: 'id', delay: 6, title: 'Both sides, different pages',
    story: "A trainee copied Erik's driver license front on one sheet and the back on a second sheet, using double-sided printing.",
    q: "What is wrong?",
    o: ["Nothing, both sides are covered", "The front and back should be on one side of a single sheet of paper. Redo the copy, not duplex", "Only the front is required", "It should be in color"],
    c: [1], why: "The copy of the ID must be front and back on one side of a single 8.5 x 11 sheet of plain white paper. Double-sided or split copies are difficult to scan and cause delays.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 31, cat: 'id', delay: 9, title: 'Signed at home',
    story: "Yuki arrives with the DS-11 filled out and already signed at home in advance.",
    q: "What do you do?",
    o: ["Accept it, a signature is a signature", "Do not accept the signature. The form must be signed in front of the acceptance agent, so have her sign a fresh DS-11", "Sign it yourself", "Cross out the signature and keep the form"],
    c: [1], why: "The applicant must sign the DS-11 in your presence, after you verify identity and administer the oath. A pre-signed form is invalid and must be replaced.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 32, cat: 'info', delay: 10, title: 'Child stays in the car',
    story: "A father brings the DS-11 and the photo for his 8-year-old son, who is waiting at home. He says the form is complete.",
    q: "What is required?",
    o: ["Accept it, the parent signed", "The child must appear in person with the parent. Applicants under 16 may not apply without being present", "Accept it with a note", "Accept it if the photo is recent"],
    c: [1], why: "Children under 16 must appear in person with their parent or guardian, even infants. Both parents consent (or one provides DS-3053). Without the child, the application cannot be accepted.", ref: U + 'need-passport/under-16.html' },
  { id: 33, cat: 'info', delay: 8, title: 'The old passport at home',
    story: "Nadia needs a new passport and says her old passport is at home. It is valid and undamaged.",
    q: "What do you tell her?",
    o: ["Leave it at home, she does not need it", "Her most recent passport should be submitted with the application, and she should return with it", "Photocopy it only", "Tell her to mail it later by regular mail"],
    c: [1], why: "A previous passport that is available must be submitted with the application. It is cancelled and returned. Forgetting it can cause delays or a request for more evidence.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 34, cat: 'orig', delay: 10, title: 'Short-form birth certificate',
    story: "Rafael's birth certificate is a small wallet-size abstract with his name, date and place of birth. It does not list his parents.",
    q: "Can you accept it?",
    o: ["Yes, it shows birth in the U.S.", "No. Birth evidence must show full names of the parents, so ask for the long-form (certified full) copy", "Yes if he signs", "Yes, add a note"],
    c: [1], why: "A birth certificate used as evidence must list the applicant's full name, date and place of birth and the full names of the parents, with the registrar's seal. Short forms are a common cause of suspension.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 35, cat: 'orig', delay: 8, title: 'The church marriage certificate',
    story: "Helen needs to document her name change. She hands you a decorative marriage certificate signed by her pastor.",
    q: "Is it enough?",
    o: ["Yes, it is a marriage certificate", "No, it needs to be the certified government (civil) marriage record, with the issuing authority's seal", "Yes, if she has a photocopy", "Yes, for name changes only"],
    c: [1], why: "A name change must be documented with a certified civil record, such as a marriage certificate issued by the government authority. Decorative or religious certificates are not accepted.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 36, cat: 'orig', delay: 8, title: 'Born abroad to U.S. parents',
    story: "Isabel was born abroad to U.S. citizen parents. She brings a Consular Report of Birth Abroad (FS-240).",
    q: "How do you treat it?",
    o: ["Reject it, only U.S. birth certificates count", "Accept it as citizenship evidence: copy it, include the original, log it, and explain it will return separately", "Return it, it is not important", "Only accept a photocopy"],
    c: [1], why: "A Consular Report of Birth Abroad is valid proof of U.S. citizenship. Treat it like any original: copy it, send the original, record it in your log and set the applicant's expectations about the separate return.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 37, cat: 'orig', delay: 9, title: 'Late-filed birth record',
    story: "Tony's birth certificate was filed when he was seven years old. The certificate shows the late filing date.",
    q: "What is the next step?",
    o: ["Accept it, no problem", "Ask for additional early public records such as baptismal or hospital records, since it was filed more than a year after birth", "Reject the application", "Ask him to get a new copy with today's date"],
    c: [1], why: "A birth certificate filed more than one year after birth is considered late-filed. Additional evidence such as early baptismal, hospital or school records is needed, or the case is suspended.", ref: U + 'need-passport/apply-in-person.html' },
  { id: 38, cat: 'orig', delay: 7, title: 'The missing entry in the log',
    story: "At end of day you count the documents and find one original marriage certificate in the tray that is not in your log.",
    q: "Best practice?",
    o: ["Leave it for tomorrow", "Identify which application it belongs to, record it in the log right away, attach it to the packet and tell your supervisor", "Throw it away", "Mail it to the applicant with no record"],
    c: [1], why: "Good practice for acceptance agents is to keep an accurate record of every original document handled, so that the specialist gets it with the right application and nothing is lost. Follow your office procedure and notify your supervisor.", ref: U + 'need-passport/apply-in-person.html' },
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
    o: ["Checks are fine if they are made out to the Department of State", "At the counter payment is by credit card only. No checks, money orders or cash, so he should have a card ready", "Tell him to go buy a money order and come back", "Say nothing, the cashier will sort it out"],
    c: [1], why: "Payments at the counter are credit card only. Checks are handled only by the courier / 5-day service area. Telling people at the door saves them a wasted trip and keeps the line moving. Confirm the cards your office accepts with your lead.", ref: U + 'how-apply/fees.html' },
  { id: 75, cat: 'pay', delay: 5, title: 'Cash and a money order',
    story: "A customer reaches the window with $200 in cash and a blank money order. His old paperwork says to pay the Department of State with a money order.",
    q: "What is correct?",
    o: ["Take the cash for the execution fee and the money order for the application fee", "Take the money order, cash is not allowed", "Explain that the counter now takes credit cards only, so he cannot pay with cash or a money order here. Do not start the application until payment is possible", "Accept both and give change"],
    c: [2], why: "Cash, checks and money orders are no longer accepted at this counter. Older instructions and websites may still mention them, so politely explain the counter's card-only rule before the packet is started.", ref: U + 'how-apply/fees.html' },
  { id: 76, cat: 'pay', delay: 5, title: 'First adult passport book',
    story: "Dana is 34 and applies for her first passport book, routine service, in person.",
    q: "How much does she pay in total?",
    o: ["$130", "$165 ($130 application fee + $35 execution fee)", "$195", "$225"],
    c: [1], why: "Adult first-time book: $" + FEE.bookAdult + " application fee (Department of State) plus the $" + FEE.exec + " execution fee (acceptance facility) = $" + (FEE.bookAdult + FEE.exec) + ". Two payments, both by credit card at this counter.", ref: U + 'how-apply/fees.html' },
  { id: 77, cat: 'pay', delay: 5, title: 'Adult passport card only',
    story: "Marcus is 41, applies for his first passport card, routine service, in person.",
    q: "How much does he pay in total?",
    o: ["$30", "$65 ($30 application fee + $35 execution fee)", "$130", "$165"],
    c: [1], why: "Adult passport card: $" + FEE.cardAdult + " application fee plus the $" + FEE.exec + " execution fee = $" + (FEE.cardAdult + FEE.exec) + ". Remember the card is not valid for international air travel.", ref: U + 'how-apply/fees.html' },
  { id: 78, cat: 'pay', delay: 6, title: 'Book and card together',
    story: "Priya, 29, asks for both a passport book and a passport card on her first application, routine service.",
    q: "How much does she pay in total?",
    o: ["$165", "$160", "$195 ($130 + $30 application fees + $35 execution fee)", "$230"],
    c: [2], why: "Adult book $" + FEE.bookAdult + " + adult card $" + FEE.cardAdult + " = $" + (FEE.bookAdult + FEE.cardAdult) + " in application fees, plus the single $" + FEE.exec + " execution fee = $" + (FEE.bookAdult + FEE.cardAdult + FEE.exec) + ". The execution fee is charged once per application, not once per document.", ref: U + 'how-apply/fees.html' },
  { id: 79, cat: 'pay', delay: 5, title: 'A ten-year-old needs a book',
    story: "Mom applies for her 10-year-old, first passport book, routine service.",
    q: "What is the total for the child's application?",
    o: ["$100", "$130", "$135 ($100 application fee + $35 execution fee)", "$165"],
    c: [2], why: "Applicants under 16 pay the lower application fee: $" + FEE.bookMinor + " for the book plus the $" + FEE.exec + " execution fee = $" + (FEE.bookMinor + FEE.exec) + ".", ref: U + 'how-apply/fees.html' },
  { id: 80, cat: 'pay', delay: 5, title: 'A 15-year-old passport card',
    story: "A father applies for a passport card for his 15-year-old (no book), routine service.",
    q: "What is the total?",
    o: ["$15", "$30", "$50 ($15 application fee + $35 execution fee)", "$65"],
    c: [2], why: "Minor (under 16) passport card: $" + FEE.cardMinor + " application fee plus the $" + FEE.exec + " execution fee = $" + (FEE.cardMinor + FEE.exec) + ".", ref: U + 'how-apply/fees.html' },
  { id: 81, cat: 'pay', delay: 6, title: 'Adult book with expedite',
    story: "Carlos, 38, applies for a first adult passport book and chooses the optional expedite service because he wants it sooner. His trip is two months away.",
    q: "How much does he pay in total?",
    o: ["$165", "$190", "$225 ($130 + $60 expedite + $35 execution)", "$255"],
    c: [2], why: "$" + FEE.bookAdult + " application + $" + FEE.expedite + " expedite + $" + FEE.exec + " execution = $" + (FEE.bookAdult + FEE.expedite + FEE.exec) + ". Expedite is the customer's choice, never added by default.", ref: U + 'how-apply/fees.html' },
  { id: 82, cat: 'pay', delay: 6, title: 'Time to renew?',
    story: "Helen holds an adult passport issued 6 years ago in her current name, undamaged. She asks what she would pay to renew at your counter.",
    q: "What do you tell her?",
    o: ["$165, the same as a first passport", "She is probably eligible to renew by mail or online with a DS-82: $130 and no $35 execution fee, so she does not need an acceptance facility", "$35 only", "$100"],
    c: [1], why: "An eligible adult renewal pays the $" + FEE.bookAdult + " application fee only. There is no execution fee because no in-person acceptance is needed. Check eligibility first (issued in the last 15 years, at age 16 or older, in her current name or with a legal name change document).", ref: U + 'how-apply/fees.html' },
  { id: 83, cat: 'pay', delay: 4, title: 'Is the commemorative design extra?',
    story: "Maria asks if the 250th anniversary commemorative design costs more than the regular design on her first adult book.",
    q: "What is her total?",
    o: ["There is an extra design fee on top of $165", "$165, the same as a standard book. The design is not a separate charge, but availability is not guaranteed", "$225, because the commemorative design is always expedited", "$130, no execution fee"],
    c: [1], why: "Per the State Department's Passport 250 information, the commemorative book follows the standard fee schedule: $" + (FEE.bookAdult + FEE.exec) + " for a first adult book. It is not a reason to expedite, and if supplies run out she receives the standard design. Confirm the current wording on the Passport 250 page.", ref: 'https://travel.state.gov/en/passports/apply/help/security-design/passport-250.html' },
  { id: 84, cat: 'pay', delay: 6, title: 'Turned 16 last month',
    story: "Sofia turned 16 last month. She wants her first passport book, routine service, and her mother brings her in.",
    q: "Which application fee applies?",
    o: ["The minor fee, $100, because she is not yet an adult", "The adult application fee, $130, plus the $35 execution fee = $165", "$30, she just needs a card", "No fee for teenagers"],
    c: [1], why: "The lower application fee is for applicants under 16. Once the applicant is 16 or older, the adult fee applies: $" + FEE.bookAdult + " + $" + FEE.exec + " = $" + (FEE.bookAdult + FEE.exec) + ". Age is based on the date of application.", ref: U + 'how-apply/fees.html' },
  { id: 85, cat: 'pay', delay: 5, title: 'Name change after 5 months',
    story: "Jordan's passport was issued five months ago. Last month she married and changed her name, and she asks whether she will be charged the full price again.",
    q: "What do you tell her?",
    o: ["She pays the full $165 again", "A name change within one year of issue is done with a DS-5504 and no application fee, with the marriage certificate and her passport sent in", "The marriage certificate is enough, nothing needs to be sent", "She must wait until the passport expires"],
    c: [1], why: "A passport issued less than one year ago can be updated for a legal name change with form DS-5504 at no application fee. She sends in the passport, the original or certified marriage certificate and a new photo. Verify the eligibility rules on the DS-5504 page.", ref: U + 'have-passport.html' },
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
    o: ["$165", "$191.87 ($130 + $35 execution + $26.87 delivery)", "$225", "$251.87"],
    c: [1], why: "1-3 day delivery is an optional $" + FEE.delivery.toFixed(2) + " charge for the return trip only. It does not speed up processing. $" + FEE.bookAdult + " + $" + FEE.exec + " + $" + FEE.delivery.toFixed(2) + " = $" + (FEE.bookAdult + FEE.exec + FEE.delivery).toFixed(2) + ".", ref: U + 'how-apply/fees.html' },
  { id: 89, cat: 'pay', delay: 7, title: 'Expedite plus 1-3 day delivery',
    story: "Victor, 45, needs his first adult passport book sooner. He chooses expedite service and the 1-3 day delivery, and he pays by credit card.",
    q: "How much does he pay in total?",
    o: ["$225", "$251.87 ($130 + $60 expedite + $35 execution + $26.87 delivery)", "$191.87", "$277.87"],
    c: [1], why: "$" + FEE.bookAdult + " application + $" + FEE.expedite + " expedite + $" + FEE.exec + " execution + $" + FEE.delivery.toFixed(2) + " delivery = $" + (FEE.bookAdult + FEE.expedite + FEE.exec + FEE.delivery).toFixed(2) + ". Expedite shortens processing and delivery shortens the return shipping: they are separate options, and both are the customer's choice.", ref: U + 'how-apply/fees.html' },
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
    o: ["Only B and C. B needs the specialist to write the name and address, and C is 118 days old", "A and B", "All four, the specialist will fix them", "Only C and D"],
    c: [0], why: "A has no date, so it cannot be accepted. D is forward-dated, so it cannot be accepted. B can be accepted: the specialist writes the missing name and address. C is backdated 118 days, within the 180-day limit, so it can be accepted.", ref: U + 'how-apply/fees.html' },
  { id: 99, cat: 'chk', delay: 5, title: "Cashier or courier, who takes the check?",
    story: "A customer at the counter hands the cashier a personal check for the application fee.",
    q: "What happens?",
    o: ["The cashier accepts it and the courier reviews it later", "The counter takes credit cards only. Checks are handled only through the courier / 5-day service area, so the cashier asks for a card", "The cashier accepts it if it is dated today", "The cashier writes the missing date on it"],
    c: [1], why: "At the counter payments are by credit card only. Check review is the courier / 5-day service area's job, and a cashier never fills in or fixes a missing date.", ref: U + 'how-apply/fees.html' },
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
    o: ["It is returned because of the blanks", "It can be accepted, and the specialist writes in the name and address", "The cashier writes in the name and address", "The courier calls the customer to fix it"],
    c: [1], why: "Missing applicant name and missing address do not stop acceptance. The specialist writes them in, not the cashier and not the courier.", ref: U + 'how-apply/fees.html' },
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
    o: ["Write today's date on it", "Process the payment as zero, since no date is written", "Accept it and let the cashier date it", "Hold the whole package for a week"],
    c: [1], why: "Nobody writes a date in. If no date is written or pre-written on the payment, process that payment as zero (courier SOP). Never fill in a date for the customer.", ref: U + 'how-apply/fees.html' },
  { id: 100, cat: 'cour', delay: 6, title: "Name on the manifest, not in the package",
    story: "You open a courier package and tick each name against the manifest. One applicant is listed on the manifest, but the application is not physically in the package.",
    q: "What do you do?",
    o: ["Process the rest and ignore the missing one", "Notify the TL, who will have you complete the discrepancy form", "Write the missing applicant's name on another application", "Return the whole package to the courier"],
    c: [1], why: "If an application is listed on the manifest but is not in the package, notify the TL. Do not guess or skip it.", ref: U },
  { id: 101, cat: 'cour', delay: 6, title: "A thirteenth application",
    story: "The courier package holds 13 applications. The manifest also lists 13.",
    q: "What is correct?",
    o: ["Process all 13, the manifest matches", "More than the allotted 12 applications in a package: notify the TL", "Send the 13th back to the courier", "Hold the 13th until the next day"],
    c: [1], why: "A package holds up to 12 applications. If more than that are submitted, notify the TL, who then has you fill out the form with the courier company, date received, courier employee name, your employee number and a comment such as which applicant was in the package but not on the manifest.", ref: U },
  { id: 102, cat: 'cour', delay: 5, title: "A second manifest inside the package",
    story: "You remove the manifest from the outside of the package. Inside, you find another manifest.",
    q: "What do you do?",
    o: ["Throw the second one away", "Place it at the back of the first manifest, and set both aside to be filed", "Keep the second one at your desk", "Fill in the second manifest and discard the first"],
    c: [1], why: "Remove the manifest from the outside of the package and set it aside to be filed. If there is a second (or additional) manifest inside, place it in the back of the first manifest.", ref: U },
  { id: 103, cat: 'cour', delay: 6, title: "Handwritten application",
    story: "A courier company submits an application that was filled out by hand. A second paper is stapled to it.",
    q: "What do you do?",
    o: ["Process the copy and discard the handwritten application", "Process the original handwritten one. The 2D bar-coded copy accompanies it, and its barcode is used to scan the application", "Process both as two separate applications", "Reject it, handwritten applications are not allowed"],
    c: [1], why: "Review the application to make sure you are processing the original and not a copy. Some courier applications are completed by hand: a 2D bar-coded copy should accompany the handwritten one, and you scan its 2D barcode.", ref: U },
  { id: 104, cat: 'cour', delay: 7, spot: true, multi: true, title: "Application prep",
    story: "You are preparing a 5-day courier application before processing it.",
    q: "Tap every step that was done wrong.", o: [], c: [1, 3],
    docs: [{ t: "Prepared application · checklist", bar: "#2c6e49", f: [{ i: 0, k: "Application barcode", v: "In the rectangle, top right corner" }, { i: 1, k: "'5 days' written", v: "Lower right corner" }, { i: 2, k: "Courier number", v: "Written in an empty section on the right side" }, { i: 3, k: "Staples at the top right", v: "Left in place" }, { i: 4, k: "Barcode/locator number", v: "Written on the check" }] }],
    why: "Write '5 days' in the upper left corner of the application, not the lower right. Remove any staples located at the top right side. The barcode goes in the rectangle at the top right, the courier number goes in an empty section on the right, and the barcode/locator number is written on the check.", ref: U },
  { id: 105, cat: 'cour', delay: 6, title: "Which delivery type?",
    story: "In TDIS you reach the Delivery Type selection. The applicant did not pay a postal fee.",
    q: "What do you select?",
    o: ["USPS Express Mail", "Priority Mail", "Counter pickup", "Leave it blank"],
    c: [1], why: "Select USPS Express Mail when the postal fee was paid. If the applicant is not paying the postal fee, select Priority Mail.", ref: U },
  { id: 106, cat: 'cour', delay: 5, title: "After you click Accept",
    story: "You finish a 5-day courier application in TDIS and click Accept.",
    q: "How many receipts print, and where do they go?",
    o: ["One receipt, kept with the application", "Three: customer copy, acceptance, and cashier copy. The customer and cashier copies are paper-clipped on the same side as the payment", "Four, stapled to the envelope", "None, 5-day courier does not issue receipts"],
    c: [1], why: "Accept gives three receipts: customer copy, acceptance and cashier copy. The customer and cashier copies are paper-clipped on the same side as your payment.", ref: U },
  { id: 107, cat: 'cour', delay: 6, title: "Batching 5-day work",
    story: "You have 30 completed 5-day courier applications ready to batch.",
    q: "What is correct?",
    o: ["Put all 30 in one purple batch", "No more than 25 applications per batch, in a purple or white batch with a Courier tab, with the 5-day courier cover sheet on top", "Use a yellow batch", "Mix them into the counter batch"],
    c: [1], why: "Batch 5-day courier work with no more than 25 applications per batch, in a purple or white batch with a Courier tab, with the cover sheet on top. Yellow batches are for Congressional courier. Then log the batch number, application number and time sent to the cashier office on the Courier Tracker.", ref: U },
  { id: 108, cat: 'cour', delay: 7, title: "Wednesday's Congressional courier",
    story: "You are processing Congressional courier applications on a Wednesday.",
    q: "Which setup is correct?",
    o: ["Counter Accept, ticket number 0000, Will Call date set to Tuesday, time 2:00pm, Courier selected. No '5 days' or courier number written on the application", "Mail Open, delivery type Priority Mail, Will Call Thursday", "Counter Accept, ticket number 1234, Will Call Wednesday", "Same as 5-day courier, with '5 days' in the upper left"],
    c: [0], why: "Congressional courier arrives Tuesday and Thursday and is in a yellow batch. Use Counter Accept, ticket number 0000, Will Call Tuesday when processing on Wednesday (Thursday when processing on Friday), time stays 2:00pm, and select Courier. Do not write '5 days' or the courier number. You receive four receipts.", ref: U },
  { id: 109, cat: 'cour', delay: 4, title: "Where do the envelopes go?",
    story: "You have emptied the courier packages. The envelopes carry applicants' names and addresses, and you have a pile of acceptance receipts.",
    q: "What do you do with them?",
    o: ["Throw them in the regular trash", "Shred the envelopes with PII and the acceptance receipts in the shred box under your workstation", "Send them to the cashier office", "File them with the manifests"],
    c: [1], why: "Shred all envelopes with PII and all acceptance receipts in the shred box under your workstation. Manifests are the ones that are filed.", ref: U },
  { id: 110, cat: 'cour', delay: 6, title: "A suspense application in the package",
    story: "A courier package contains a suspense application. Suspense items are usually listed at the bottom of the application.",
    q: "What do you do?",
    o: ["Process it like a normal application", "Retrieve the application from the courier suspense cabinet and match the document received to it. The TL then batches them for the courier suspense team on the adjudication side", "Return it to the courier", "Hand it to the cashier"],
    c: [1], why: "When a suspense application arrives, retrieve the application from the courier suspense cabinet and match the document with it. Once all are collected, the TL batches them and forwards them to the courier suspense team on the adjudication side.", ref: U },
  { id: 111, cat: 'cour', delay: 5, title: "Courier sign-in window",
    story: "Courier packages are taken in at Window 20. You check each one against the manifest.",
    q: "Which is correct?",
    o: ["Take them any time and sign the manifest yourself", "Collect 5-day submissions from 7:30am to 9:00am, check that the courier signed each package on the manifest, and initial the manifest with the verified application count. File the manifests in the cabinet", "Throw the manifest away once opened", "Let the courier initial it for you"],
    c: [1], why: "All 5-day courier work is collected daily from 7:30am to 9:00am. The authorized courier signs each package on the manifest, the employee initials it to show the package was verified against the total number of applications, and all manifests are filed in the cabinet for future reference.", ref: U },
  { id: 112, cat: 'cour', delay: 4, title: "Where is courier intake?",
    story: "A courier driver walks into the lobby with two packages of applications and asks where to drop them off.",
    q: "Where do you send the driver?",
    o: ["Any open window, the next available agent will take them", "Window 20, where courier intake is accepted", "The cashier office, which opens the packages", "Leave them with the greeter at check-in"],
    c: [1], why: "Courier intake is accepted at Window 20. Packages are not dropped at random windows or with the greeter, because each one has to be checked against its manifest and signed for.", ref: U },
  { id: 113, cat: 'cour', delay: 6, title: "Child book and card, 5-day",
    story: "A courier package contains an application for a 10-year-old who wants both a passport book and a passport card. The service is 5-day (expedited), no 1-3 day delivery.",
    q: "What is the total owed, execution fee included?",
    o: ["$115", "$175", "$210 ($100 + $15 + $60 expedite + $35 execution)", "$245"],
    c: [2], why: "Under 16, book and card together: $" + (FEE.bookMinor + FEE.cardMinor) + " application fee, plus $" + FEE.expedite + " expedite for 5-day service, plus the $" + FEE.exec + " execution fee = $" + (FEE.bookMinor + FEE.cardMinor + FEE.expedite + FEE.exec) + ". It is one application with both boxes checked.", ref: U + 'how-apply/fees.html' },
  { id: 114, cat: 'cour', delay: 7, title: "Which payment goes where?",
    story: "The same 10-year-old's package needs a book and a card with 5-day service. The parent asks how the money is split.",
    q: "What is the amount for the payment to the Department of State, and what is paid separately?",
    o: ["$210 to the Department of State, nothing separate", "$175 ($100 + $15 + $60 expedite) to the Department of State, and the $35 execution fee paid separately to the facility", "$115 to the Department of State, and $95 to the facility", "$145 to the Department of State, and $65 to the facility"],
    c: [1], why: "The State Department payment is the application fee plus the expedite fee: $" + (FEE.bookMinor + FEE.cardMinor + FEE.expedite) + ". The $" + FEE.exec + " execution fee is a separate payment to the acceptance facility and is never combined with the State payment.", ref: U + 'how-apply/fees.html' },
  { id: 115, cat: 'cour', delay: 6, title: "Adult book and card, 5-day",
    story: "A 34-year-old applying for the first time wants a book and a card with 5-day service.",
    q: "What is the total owed, execution fee included?",
    o: ["$160", "$220", "$255 ($130 + $30 + $60 expedite + $35 execution)", "$290"],
    c: [2], why: "Adult book and card: $" + (FEE.bookAdult + FEE.cardAdult) + " application fee, $" + FEE.expedite + " expedite and $" + FEE.exec + " execution = $" + (FEE.bookAdult + FEE.cardAdult + FEE.expedite + FEE.exec) + ".", ref: U + 'how-apply/fees.html' },
  { id: 116, cat: 'cour', delay: 6, title: "Child book with 1-3 day delivery",
    story: "A 7-year-old's package is for a passport book only, 5-day service, and the parent also paid for the 1-3 day delivery.",
    q: "What is the total owed, execution fee included?",
    o: ["$160", "$195", "$221.87 ($100 + $60 expedite + $26.87 delivery + $35 execution)", "$247.87"],
    c: [2], why: "$" + FEE.bookMinor + " minor book fee + $" + FEE.expedite + " expedite + $" + FEE.delivery.toFixed(2) + " delivery + $" + FEE.exec + " execution = $" + (FEE.bookMinor + FEE.expedite + FEE.delivery + FEE.exec).toFixed(2) + ". The delivery fee is only for the return shipping.", ref: U + 'how-apply/fees.html' },
  { id: 117, cat: 'cour', delay: 6, title: "Turned 16 last month, 5-day",
    story: "A package holds a first passport book application for a girl who turned 16 last month. Service is 5-day.",
    q: "Which fee applies and what is the total?",
    o: ["Minor fee: $100 + $60 + $35 = $195", "Adult fee: $130 + $60 + $35 = $225", "Adult fee with no execution fee: $190", "Adult fee: $130 + $35 = $165, 5-day is free"],
    c: [1], why: "From age 16 the adult application fee applies: $" + FEE.bookAdult + " + $" + FEE.expedite + " expedite + $" + FEE.exec + " execution = $" + (FEE.bookAdult + FEE.expedite + FEE.exec) + ". Age is based on the date of application.", ref: U + 'how-apply/fees.html' },
  { id: 118, cat: 'cour', delay: 6, title: "Adult renewal in a courier package",
    story: "A DS-82 renewal for an adult book and card arrives in a 5-day package.",
    q: "What is the total owed?",
    o: ["$255, with the $35 execution fee", "$220 ($130 + $30 + $60 expedite) and no execution fee", "$160", "$190"],
    c: [1], why: "A DS-82 renewal has no execution fee because no in-person acceptance is needed: $" + (FEE.bookAdult + FEE.cardAdult) + " + $" + FEE.expedite + " expedite = $" + (FEE.bookAdult + FEE.cardAdult + FEE.expedite) + ".", ref: U + 'how-apply/fees.html' },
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
    o: ["Two applications are needed, one per product", "One application with both boxes checked covers both. The fees are added together", "Process the book now and ask for the card later", "Reject it as incomplete"],
    c: [1], why: "A book and a card can be requested on one application. Check both boxes, then add the application fees together and apply the expedite and execution fees as usual.", ref: U },
  { id: 122, cat: 'cour', delay: 6, title: "Fewer applications than the manifest",
    story: "At Window 20 you open a package. The manifest lists 8 applications, but only 7 are inside.",
    q: "What do you do?",
    o: ["Initial the manifest at 8 and carry on", "Do not initial the full count. Tell the TL, who has you fill out the discrepancy form", "Take an application from another package to fill the gap", "Send the whole package back"],
    c: [1], why: "A package that does not match its manifest is a discrepancy. Notify the TL, who has you complete the form. Never initial a count you did not verify.", ref: U },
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
];
// Shuffle answer order once per page load so the correct answer is not always in the same position.
CASES.forEach(cs => { if (!cs.spot && cs.o && cs.o.length > 1) { const idx = cs.o.map((_, i) => i); for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = idx[i]; idx[i] = idx[j]; idx[j] = t; } cs.o = idx.map(i => cs.o[i]); cs.c = cs.c.map(k => idx.indexOf(k)); } });
const CAT_NAME = {}; CATS.forEach(c => CAT_NAME[c.id] = c.e + ' ' + c.n);
const NAMES = {1:'Maria Santos',2:'Daniel Reyes',3:'Priya Nair',4:'Omar Haddad',5:'Linda Brooks',6:'Tom Becker',7:'Amina Yusuf',8:'Carlos Mena',9:'Jessica Hall',10:'Rosa Delgado',11:'Ken Watanabe',12:'Maria Lopez',13:'Walk-in applicant',14:'Mother with child',15:'Sam Porter',16:'Nina Kowalski',17:'Ahmed Farouk',18:'Elena Petrova',19:'Grace Okafor',20:'Hector Ruiz',21:'Walter Grant',22:'Beatrice Lang',23:'Paulo Costa',24:'Sofia Marin',25:'Ana Vidal',26:'Jordan Tate',27:'Mei Lin',28:'Dean Murphy',29:'Lucille Bates',30:'Erik Solberg',31:'Yuki Tanaka',32:'Father at the window',33:'Nadia Karim',34:'Rafael Ortiz',35:'Helen Wright',36:'Isabel Moreau',37:'Tony Russo',38:'Your own desk',74:'Mr. Alvarez',75:'Customer with cash',76:'Dana Cole',77:'Marcus Bell',78:'Priya Nair',79:'Mother with child',80:'Father at the window',81:'Carlos Mena',82:'Helen Ward',83:'Maria Santos',84:'Sofia Reed',85:'Jordan Pike',86:'Cashier desk',87:'Mother with two kids',88:'Nora Hale',89:'Victor Lam',90:'Courier tray',91:'Courier tray',92:'Courier tray',93:'Courier tray',94:'Courier tray',95:'Courier tray',96:'Courier tray',97:'Courier tray',98:'Courier tray',99:'Customer with a check',100:'Courier package',101:'Courier package',102:'Courier package',103:'Courier company',104:'Courier application',105:'Courier application',106:'Courier application',107:'Courier batch',108:'Congressional courier',109:'Courier desk',110:'Courier package',111:'Courier desk',123:'Courier tray',124:'Courier tray',125:'Courier tray',126:'Courier tray',127:'Courier tray',128:'Courier tray',129:'Courier tray',130:'Courier tray',131:'Courier tray',132:'Courier tray',133:'Courier tray',134:'Courier tray',135:'Courier tray',136:'Check tray',137:'Cashier desk',138:'Four customers',139:'Window 20',140:'Courier tray',141:'Courier desk',142:'Cashier desk',143:'Courier tray',112:'Courier driver',113:'Courier package',114:'Parent at the window',115:'Courier package',116:'Courier package',117:'Courier package',118:'Courier package',119:'Courier worksheet',120:'Courier package',121:'Courier package',122:'Window 20'};
const COLORS = ['#1b3a6b','#a8321f','#1f6a45','#6a3d8f','#8a5a00','#0f6b7a'];
const BADGES = [
  { id: 'first', n: 'First Shift', d: 'Finish any shift or drill.' },
  { id: 'perfect', n: 'Perfect Packet', d: 'Every case right in a shift.' },
  { id: 'combo', n: 'On a Roll', d: 'Reach a streak of 6.' },
  { id: 'speed', n: 'Speed Demon', d: '5 fast correct answers in a game.' },
  { id: 'clean', n: 'Zero Delay', d: 'No delay days across 5+ cases.' },
  { id: 'survivor', n: 'Marathon Survivor', d: 'Finish the marathon with a life left.' },
  { id: 'eagle', n: 'Eagle Eye', d: 'Get 3 document checks right in one game.' }
].concat(CATS.map(c => ({ id: 'pro_' + c.id, n: c.n + ' Pro', d: 'Perfect drill in ' + c.n + '.' })));
const BASE = 'display:flex;align-items:center;gap:12px;text-align:left;width:100%;min-height:52px;padding:10px 14px;border-radius:8px;font-size:16px;color:#14233f;box-sizing:border-box;';
const KEY = 'counterdesk.v1';
const ROLES = [{ id: 'all', e: '🌐', n: 'All roles', d: 'Every case, mixed.' }, { id: 'greeter', e: '👋', n: 'Greeter / Check-in', d: 'Catch problems at the door, before the customer reaches the window.' },
  { id: 'agent', e: '🛂', n: 'Acceptance agent', d: 'Verify identity, citizenship evidence, photocopies and signatures.' }, { id: 'data', e: '⌨️', n: 'Data entry', d: 'Type exactly what the documents say and catch mismatches.' }, { id: 'cashier', e: '💵', n: 'Cashier', d: 'Get fees, expedite and payees right.' }, { id: 'courier', e: '📦', n: 'Courier / 5-day service', d: 'Review the checks that arrive with 5-day service packets.' }];
const RMAP = { greeter: [88,74,75,82,83,68,69,70,71,72,73,22,1,2,3,4,5,6,7,8,19,20,21,23,24,25,26,27,28,29,32,33,39,41,45,46,48,49,50,52,55,56,58,59,60,62,63,64,65,66], cashier: [136,137,138,140,142,143,113,114,115,116,117,118,119,120,123,124,125,126,127,128,129,130,131,132,133,134,135,99,90,91,92,93,94,95,96,97,98,88,89,74,75,76,77,78,79,80,81,82,83,84,85,86,87,1,2,3,4,19,22,44,66], courier: [136,137,138,139,140,141,142,143,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,111,100,101,102,103,104,105,106,107,108,109,110,90,91,92,93,94,95,96,97,98,99], data: [11,12,13,14,15,33,34,35,36,37,40,41,42,43,47,53,54,55,56,57,60,61,62,63,67] };
const rolesOf = id => ['agent'].concat(Object.keys(RMAP).filter(r => RMAP[r].indexOf(id) >= 0));
const poolIds = (role, cat) => CASES.filter(c => (role === 'all' || rolesOf(c.id).indexOf(role) >= 0) && (!cat || c.cat === cat)).map(c => c.id);
const shuf = a => a.slice().sort(() => Math.random() - 0.5);
const LEVELS = ['Trainee', 'Counter Clerk', 'Acceptance Agent', 'Senior Agent', 'Lead Agent', 'Master Verifier', 'Passport Pro'];
const lvlOf = xp => 1 + Math.floor(Math.sqrt(xp / 40));
const lvlName = l => LEVELS[Math.min(l - 1, LEVELS.length - 1)];
const FACES = ['👩','👨','🧑','👵','👴','👩‍🦱','👨‍🦰','🧔','👩‍🦳','🧑‍🦲'];
const SHAPES = [{ pd: 'M50 4C62 12 78 12 92 10C92 50 86 78 50 104C14 78 8 50 8 10C22 12 38 12 50 4Z', rib: 1 },
  { pd: 'M50 4L94 30L84 86L50 104L16 86L6 30Z', rib: 0 }, { pd: 'M10 8H90V58A40 40 0 0 1 10 58Z', rib: 0 }];
const GR = ['gGold', 'gSilver', 'gBronze', 'gBlue', 'gGreen', 'gPurple'];
const RINGS = { gGold: '#f6d3b3', gSilver: '#d6d6d6', gBronze: '#cdb8ad', gBlue: '#c4d4ff', gGreen: '#c6efd9', gPurple: '#e0ccf7', gGray: '#cfcfcf' };
const BEMOJI = { first: '🎟️', perfect: '💯', combo: '🔥', speed: '⚡', clean: '✅', survivor: '🛡️', eagle: '🦅', pro_svc: '💵', pro_pay: '💳', pro_chk: '🧾', pro_cour: '📦', pro_photo: '📸', pro_id: '🆔', pro_info: '📝', pro_orig: '📜' };
const art = (i, locked, emoji) => { const sh = SHAPES[i % 3], g = locked ? 'gGray' : GR[i % GR.length];
  return { pd: sh.pd, rib: sh.rib, fill: 'url(#' + g + ')', ring: RINGS[g], emoji: locked ? '🔒' : emoji, svgStyle: locked ? 'opacity:.65;' : '' }; };
const tMaxOf = c => c.game ? 60000 : c.multi ? 40000 : 30000;
// Mini-games: 'sort' (drag items into boxes), 'order' (put steps in sequence), 'memory' (flip and match pairs).
const gm = c => c.game === 'order'
  ? { cap: 1, buckets: c.steps.map((_, i) => ({ e: String(i + 1), t: '' })), items: c.steps.map((t, i) => ({ t, b: i })) }
  : { cap: 99, buckets: c.buckets, items: c.items };
const initGame = c => {
  if (!c || !c.game) return null;
  if (c.game === 'memory') { const deck = []; c.pairs.forEach((p, i) => { deck.push({ p: i, t: p[0] }); deck.push({ p: i, t: p[1] }); }); return { deck: shuf(deck), open: [], matched: [], miss: 0, lock: false }; }
  return { place: {}, hold: null, order: shuf(gm(c).items.map((_, i) => i)) };
};
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { screen: 'home', mode: 'shift', cat: '', queue: [], idx: 0, sel: [], done: false, ok: false, timeout: false,
      score: 0, streak: 0, best: 0, delay: 0, hearts: 3, log: [], t: 30000, tMax: 30000, lastPts: 0, lastFast: false, fast: 0,
      name: '', xp: 0, badges: [], board: [], rboard: null, rerr: false, profMsg: '', progName: '', agentId: '', timerOn: true, hard: true, muted: false, newBadges: [], xpGain: 0, lvlUp: false, boardMsg: '', endLabel: '', retired: false, shown: 0, confetti: [], tier: 3, role: 'all', spotOk: 0 };
  }
  componentDidMount() {
    try {
      const p = JSON.parse(window.localStorage.getItem(KEY) || 'null');
      if (p) this.setState({ name: p.name || '', xp: p.xp || 0, badges: p.badges || [], board: p.board || [], timerOn: p.timerOn !== false, hard: p.hard !== false, muted: !!p.muted, role: p.role || 'all', progName: p.progName || '', agentId: p.agentId || '' });
    } catch (e) {}
    this.fetchBoard();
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
  fetchBoard() {
    const c = this.remoteCfg(); if (!c) return Promise.resolve();
    return fetch(c.supabaseUrl + '/rest/v1/scores?select=client_id,name,score,right_count,total,mode&order=score.desc,created_at.asc&limit=10', { headers: { apikey: c.supabaseKey, Authorization: 'Bearer ' + c.supabaseKey } })
      .then(r => r.ok ? r.json() : Promise.reject(r.status))
      .then(rows => this.setState({ rboard: rows.map(r => ({ id: r.client_id, name: r.name, score: r.score, right: r.right_count, total: r.total, mode: r.mode })), rerr: false }))
      .catch(() => this.setState({ rerr: true }));
  }
  postScore(entry) {
    const c = this.remoteCfg(); if (!c) return Promise.resolve();
    return fetch(c.supabaseUrl + '/rest/v1/scores', { method: 'POST', headers: { apikey: c.supabaseKey, Authorization: 'Bearer ' + c.supabaseKey, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ client_id: String(entry.id), name: entry.name, score: entry.score, right_count: entry.right, total: entry.total, mode: entry.mode }) })
      .then(r => { if (!r.ok) throw new Error(r.status); return this.fetchBoard(); })
      .then(() => { const b = this.state.rboard || [], k = b.findIndex(e => e.id === String(entry.id));
        this.setState({ boardMsg: k >= 0 ? 'Your score is #' + (k + 1) + ' on the shared leaderboard.' : 'Saved to the shared leaderboard. Not in the top 10 this time.' }); })
      .catch(() => this.setState({ rerr: true }));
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
    try { window.localStorage.setItem(KEY, JSON.stringify({ name: s.name, xp: s.xp, badges: s.badges, board: s.board, timerOn: s.timerOn, hard: s.hard, muted: s.muted, role: s.role, progName: s.progName, agentId: s.agentId })); } catch (e) {}
  }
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
    const q = ids.slice();
    for (let i = q.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }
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
    this.beep(ok ? [[523, 0.09], [659, 0.09], [784, 0.16]] : [[220, 0.18], [150, 0.28]]);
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
    if (s.mode === 'marathon' && !s.retired && s.hearts > 0 && n === s.queue.length) add('survivor');
    if (s.mode === 'drill' && n >= 4 && right === n) add('pro_' + s.cat);
    const xpGain = Math.round(s.score / 8) + (n > 0 ? 20 : 0) + earned.length * 25;
    const xp = s.xp + xpGain;
    const lvlUp = lvlOf(xp) > lvlOf(s.xp);
    const entry = { id: Date.now(), name: s.name.trim() || 'Agent', score: s.score, right, total: s.queue.length, mode: (s.mode === 'shift' ? 'Shift' : s.mode === 'marathon' ? 'Marathon' : 'Drill') + (s.hard ? ' · Hard' : '') + (s.role === 'all' ? '' : ' · ' + ROLES.find(r => r.id === s.role).n) };
    const board = s.board.concat([entry]).sort((a, b) => b.score - a.score).slice(0, 10);
    const pos = board.findIndex(e => e.id === entry.id);
    const badges = s.badges.concat(earned);
    const boardMsg = pos >= 0 ? 'Your score is #' + (pos + 1) + ' on this device\'s leaderboard.' : 'Not in the top 10 this time. Beat ' + board[board.length - 1].score + ' to get on the board.';
    const cols = ['#e0543c', '#f2b01e', '#1f8a5b', '#3b6fe0', '#7a3fc0', '#ff7aa8'];
    const confetti = Array.from({ length: 40 }, (_, i) => ({ style: 'position:absolute;top:-24px;left:' + (Math.random() * 100) + '%;width:' + (6 + Math.random() * 7) + 'px;height:' + (10 + Math.random() * 8) + 'px;background:' + cols[i % 6] + ';border-radius:2px;animation:fall ' + (2.6 + Math.random() * 2) + 's linear ' + (Math.random() * 1.2) + 's 2 both' }));
    const pc = n ? right / n : 0;
    const tier = s.retired ? 4 : pc >= 0.9 ? 0 : pc >= 0.7 ? 1 : pc >= 0.5 ? 2 : 3;
    this.setState({ screen: 'result', shown: 0, confetti, tier, xp, badges, board, newBadges: earned, xpGain, lvlUp, boardMsg, lastEntry: entry.id,
      endLabel: s.retired ? 'SENT FOR RETRAINING' : 'END OF SHIFT' });
    this.save({ xp, badges, board });
    this.postScore(entry);
    if (s.name && s.name.trim()) this.saveProfile(s.name, s.agentId, xp, badges);
    this.beep(s.retired ? [[300, 0.2], [220, 0.3]] : [[523, 0.1], [659, 0.1], [784, 0.1], [1047, 0.3]]);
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
    if (cur0 && s.hard && !s.done) { cur.title = cur0.game ? '🎮 Mini-game' : cur0.spot ? '🔍 Document check' : '🧑‍💼 Applicant at your window'; cur.catName = '❔ Situation hidden'; cur.who = 'Walk-in applicant'; }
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
    const isMem = isGame && cur0.game === 'memory', isSort = isGame && !isMem;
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
      isGame, isSort, isMem, gtray, ggroups, gcards, gameHint, hasTray: gtray.length > 0, showGameSubmit: isSort && !s.done, gameOver: e => { if (e && e.preventDefault) e.preventDefault(); },
      gameSubmit: () => this.gSubmit(), trayDrop: e => { if (e && e.preventDefault) e.preventDefault(); if (this._drag !== undefined && this._drag !== null && !this.state.done) this.gUnplace(this._drag); this._drag = null; },
      gameSubmitStyle: 'align-self:flex-start;min-height:48px;padding:0 24px;border-radius:8px;border:0;color:#fff;font-size:16px;font-weight:600;background:' + (gAllPlaced ? '#1b3a6b' : '#8a93a6'),
      docs, hasDocs: docs.length > 0, showMultiHint: !!(cur0 && cur0.multi && !cur0.spot),
      spotHint: 'Tap every field that is wrong or missing, then press Submit. If the packet is clean, submit with nothing flagged.',
      shiftN: Math.min(10, pool.length), roleDesc: ROLES.find(r => r.id === s.role).d,
      roles: ROLES.map(r => ({ e: r.e, n: r.n, count: poolIds(r.id).length, on: s.role === r.id,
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
      badges: BADGES.map((b) => { const e = s.badges.indexOf(b.id) >= 0; return Object.assign({ n: b.n, d: b.d, status: e ? '✨ Earned' : '🔒 Locked',
        style: 'border-radius:8px;padding:10px 12px;border:2px solid ' + (e ? '#1f6a45' : '#cdc6b0') + ';background:' + (e ? '#e3f1e8' : '#fff') + ';color:' + (e ? '#14233f' : '#4a5568') }, art(BADGES.indexOf(b), !e, BEMOJI[b.id])); }),
      badgeCount: s.badges.length, badgeTotal: BADGES.length,
      board: (this.remoteCfg() && s.rboard ? s.rboard : s.board).map((e, i) => ({ pos: ['🥇', '🥈', '🥉'][i] || String(i + 1), name: e.name, score: e.score, right: e.right, total: e.total, mode: e.mode,
        style: 'display:flex;gap:8px;align-items:center;padding:8px 12px;border-radius:8px;border:2px solid ' + (String(e.id) === String(s.lastEntry) ? '#a8321f' : '#cdc6b0') + ';background:#fff' })),
      noBoard: (this.remoteCfg() && s.rboard ? s.rboard : s.board).length === 0,
      profMsg: s.profMsg || '', agentId: s.agentId || '',
      boardNote: this.remoteCfg() ? (s.rerr ? 'Shared leaderboard unavailable right now. Your score is still kept in this browser.' : 'Shared leaderboard: scores from everyone using this link.') : 'Scores are saved in this browser on this device.',
      allCases: CASES.map(c => ({ title: c.title, why: c.why, catName: CAT_NAME[c.cat] })),
      cats: CATS.map(c => ({ e: c.e, n: c.n, d: c.d, count: poolIds(s.role, c.id).length, go: () => this.begin(poolIds(s.role, c.id), 'drill', c.id) })),
      startShift: () => this.begin(shuf(poolIds(s.role)).slice(0, 10), 'shift'),
      startMarathon: () => this.begin(poolIds(s.role), 'marathon'),
      again: () => {
        if (s.mode === 'drill') this.begin(poolIds(s.role, s.cat), 'drill', s.cat);
        else if (s.mode === 'marathon') this.begin(poolIds(s.role), 'marathon');
        else this.begin(shuf(poolIds(s.role)).slice(0, 10), 'shift');
      },
      setName: e => { const v = e && e.target ? e.target.value : ''; this.setState({ name: v, profMsg: this.remoteCfg() && v.trim() ? 'Checking for saved progress…' : '' }); this.save({ name: v }); clearTimeout(this.nameTimer); this.nameTimer = setTimeout(() => this.syncProfile(this.state.name, this.state.agentId), 900); },
      setAgentId: e => { const v = this.cleanId(e && e.target ? e.target.value : ''); this.setState({ agentId: v, profMsg: this.remoteCfg() && v ? 'Checking for saved progress…' : '' }); this.save({ agentId: v }); clearTimeout(this.nameTimer); this.nameTimer = setTimeout(() => this.syncProfile(this.state.name, this.state.agentId), 900); },
      toggleTimer: () => { const v = !this.state.timerOn; this.setState({ timerOn: v }); this.save({ timerOn: v }); },
      toggleHard: () => { const v = !this.state.hard; this.setState({ hard: v }); this.save({ hard: v }); },
      toggleMute: () => { const v = !this.state.muted; this.setState({ muted: v }); this.save({ muted: v }); },
      openRef: () => this.setState({ screen: 'ref' }),
      goHome: () => this.setState({ screen: 'home' }),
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
