// Turkish menu, link lists and labels for the pages in public/tr/.
// Pages without a Turkish version keep their English address.
const HUB = '/blog/cent-s-2027-sinavi-rehberi';

const imat = [
  ['IMAT sınavı', '/tr/imat'],
  ['İtalya’da tıp okumak', '/tr/italyada-tip-okumak'],
  ['IMAT çıkmış sorular PDF', '/imat-past-papers'],
  ['IMAT puan hesaplama', '/imat-score-calculator'],
  ['IMAT konuları 2027', '/imat-syllabus-2027'],
  ['IMAT deneme sınavı', '/imat-mock'],
  ['IMAT taban puanları', '/imat-cutoff-trends-2027'],
  ['IMAT 2027 sınav tarihi', '/imat-exam-dates-2027'],
  ['IMAT soru bankası', '/imat-question-bank'],
  ['IMAT kitapları', '/imat-preparation-books'],
];
const cents = [
  ['CEnT-S rehberi', HUB],
  ['CEnT-S soruları PDF', '/tr/cents-sinavi-sorulari'],
  ['CEnT-S deneme sınavı', '/tr/cents-deneme-sinavi'],
  ['CEnT-S sınav tarihleri', '/tr/cents-sinav-tarihleri'],
  ['CEnT-S konuları 2027', '/cent-s-syllabus-2027'],
  ['CEnT-S sınav ücreti', '/cent-s-exam-fees'],
  ['CEnT-S taban puanları', '/cent-s-cutoff-2027'],
  ['CEnT-S kitapları', '/best-books-for-cent-s-2027'],
  ['CEnT-S tam denemeler', '/cent-s-mock'],
];
const tolc = [
  ['TOLC rehberi', '/tolc-exam-ultimate-guide-2027'],
  ['TOLC konuları 2027', '/tolc-syllabus-2027'],
  ['TOLC sınav tarihleri', '/tolc-exam-dates-2027'],
  ['TOLC deneme sınavı', '/tolc-mock-test-free-2027'],
  ['TOLC ve IMAT farkı', '/tolc-vs-imat-2027'],
  ['TIL-I (Politecnico di Torino)', '/til-i-exam-guide-2027'],
];
const italy = [
  ['Türkiye’den İtalya’da okumak', '/blog/turkiye-den-italya-da-okumak-2026-turk-ogrenciler-tam-rehber'],
  ['İtalya’da tıp okumak', '/tr/italyada-tip-okumak'],
  ['İtalya üniversiteleri', '/study-in-italy/universities-2027'],
  ['Universitaly ön kayıt', '/universitaly-pre-enrollment-guide'],
  ['Harçlar ve burslar', '/study-in-italy/tuition-fees-2027'],
  ['IELTS’siz İtalya', '/study-in-italy/without-ielts'],
];
const as = (list) => list.map(([label, path]) => ({ label, path }));
export const links = { imat: as(imat), cents: as(cents), tolc: as(tolc), italy: as(italy) };
export const examPaths = { imat: '/tr/imat', cents: HUB, tolc: '/tolc-exam-ultimate-guide-2027' };
export const columns = { imat: ['IMAT ve tıp', [...imat, ['Universitaly ön kayıt', '/universitaly-pre-enrollment-guide'], ['Harçlar ve burslar', '/study-in-italy/tuition-fees-2027']]], cents: ['CEnT-S', cents], italy: ['İtalya’da okumak', italy] };

const words = {
  Exams: 'Sınavlar', Mocks: 'Denemeler', 'IMAT Mocks': 'IMAT denemeleri', 'CEnT-S Mocks': 'CEnT-S denemeleri',
  Resources: 'Kaynaklar', Free: 'Ücretsiz', Pricing: 'Fiyatlar', Courses: 'Kurslar', Blog: 'Blog', About: 'Hakkımızda', 'About Us': 'Hakkımızda',
  Store: 'Mağaza', Contact: 'İletişim', 'Contact Us': 'İletişim', Language: 'Dil', 'IMAT (Medicine)': 'IMAT (Tıp)',
  'IMAT (Medicine) Hub': 'IMAT (Tıp)', 'CEnT-S Hub': 'CEnT-S', 'TOLC (CISIA) Hub': 'TOLC (CISIA)', 'View Main Guide &rarr;': 'Ana rehber &rarr;',
  'View Main IMAT (Medicine) Guide &rarr;': 'IMAT rehberi &rarr;', 'View Main CEnT-S Guide &rarr;': 'CEnT-S rehberi &rarr;', 'View Main TOLC (CISIA) Guide &rarr;': 'TOLC rehberi &rarr;',
  Login: 'Giriş', 'Login / Register': 'Giriş / Kayıt',
  Company: 'Kurumsal', 'Blog & News': 'Blog', 'Blog &amp; News': 'Blog', 'ItaloStudy Store': 'ItaloStudy mağazası', 'Pricing Plans': 'Fiyatlar', Status: 'Sistem durumu',
  'CENT-S 2027': 'CEnT-S 2027', 'Study in Italy': 'İtalya’da okumak',
  'Empowering students for Italian entrance exams with expert-led preparation and strategic guidance for success.': 'İtalya’daki üniversite giriş sınavlarına hazırlık: deneme sınavları, soru bankası, kitaplar ve video dersler.',
  'Coming soon on': 'Yakında', 'Coming soon on the': 'Yakında', Privacy: 'Gizlilik', Terms: 'Kullanım koşulları', Refunds: 'İade',
  '. ALL RIGHTS RESERVED.': '', ' ITALOSTUDY PRIVATE LIMITED. ALL RIGHTS RESERVED.': ' ITALOSTUDY PRIVATE LIMITED. Tüm hakları saklıdır.',
  'ItaloStudy is owned and operated by ITALOSTUDY PRIVATE LIMITED.': 'ItaloStudy, ITALOSTUDY PRIVATE LIMITED’e aittir ve onun tarafından işletilir.',
};
const labels = {
  'Open navigation menu': 'Menüyü aç', 'Close navigation menu': 'Menüyü kapat', Main: 'Ana menü', 'Change language': 'Dili değiştir', Menu: 'Menü',
  'Follow ItaloStudy on Instagram': 'Instagram’da ItaloStudy', 'Join the ItaloStudy WhatsApp Community': 'ItaloStudy WhatsApp grubu', 'Follow ItaloStudy on LinkedIn': 'LinkedIn’de ItaloStudy',
  'Doubtster video explanations': 'Doubtster video çözümleri',
};
// Names that stay the same in Turkish
const same = /^(Blog|Doubtster|English|Italiano|Türkçe|EN|IT|TR|Google Play|App Store|©|\d{4}|CEnT-S|TOLC \(CISIA\)|IMAT 2027)$/;

export function translate(html) {
  const own = new Set(Object.values(links).flat().map((l) => l.label));
  const missing = new Set();
  const out = html.replace(/>([^<>]+)(?=<)/g, (all, text) => {
    const key = words[text] !== undefined ? text : text.trim();
    if (!key) return all;
    if (words[key] !== undefined) return '>' + text.replace(key, () => words[key]);
    if (!same.test(key) && !own.has(key)) missing.add(key);
    return all;
  }).replace(/ (aria-label|title)="([^"]+)"/g, (all, name, text) => (labels[text] ? ` ${name}="${labels[text]}"` : all));
  if (missing.size) throw new Error(`tr.mjs has no Turkish for: ${[...missing].join(' | ')}`);
  return out;
}
