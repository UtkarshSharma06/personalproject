import { HUB } from './nav-tr.js';

// Turkish text of /tr. Same fields as src/data/home-text.ts.
// Used by src/pages/IndexTurkey.tsx and, through homeTrSeo, by api/static-seo-router.js.
const GUIDE = '/blog/turkiye-den-italya-da-okumak-2026-turk-ogrenciler-tam-rehber';

export const homeTr = {
    seo: {
        title: 'CEnT-S Sınavı ve IMAT 2027: Deneme, Sorular, PDF | ItaloStudy',
        description: 'CEnT-S (cents) sınavı ve IMAT 2027 için ücretsiz deneme sınavı, çözümlü sorular, PDF, sınav tarihleri ve puan hesaplama. İtalya’da okumak isteyenler için.'
    },
    intro: {
        title: ['CEnT‑S ve IMAT deneme sınavları.', 'Sınav günü sürpriz olmasın.'],
        text: '2027 sınavları için denemeler, örnek sorular, çıkmış sorular ve kitaplar.',
        button: 'Ücretsiz deneme çöz',
        whatsapp: 'WhatsApp grubumuza katıl'
    },
    shortcutsLabel: 'Çok açılan sayfalar',
    shortcuts: [
        ['mock', 'CEnT‑S deneme sınavı', '/tr/cents-deneme-sinavi'],
        ['paper', 'CEnT‑S soruları PDF', '/tr/cents-sinavi-sorulari'],
        ['book', 'CEnT‑S sınavı rehberi', HUB],
        ['dates', 'CEnT‑S sınav tarihleri', '/tr/cents-sinav-tarihleri'],
        ['timer', 'IMAT sınavı', '/tr/imat'],
        ['papers', 'IMAT çıkmış sorular', '/imat-past-papers'],
        ['calculator', 'IMAT puan hesaplama', '/tr/imat#puan-hesaplama'],
        ['list', 'İtalya’da tıp okumak', '/tr/italyada-tip-okumak']
    ],
    exam: {
        title: ['Kameralı deneme sınavları.', 'Gerçeğine en yakın prova.'],
        text: 'Süresi, puanlaması ve açık kamerasıyla baştan sona CEnT‑S ve IMAT denemeleri.',
        links: [['Ücretsiz CEnT‑S denemesi', '/cent-s-mock'], ['Ücretsiz IMAT denemesi', '/imat-mock'], ['Tüm planlar', '/pricing#global-plus']],
        alts: [
            'ItaloStudy’de CEnT-S deneme sınavı: şekilli bir mantık sorusu, sınav süresi ve soru listesi',
            'Kamera, yüz, telefon ve ekran kontrollerini gösteren sınav gözetim paneli'
        ],
        facts: [
            ['Kamera kontrolü', 'Telefonu, odadaki ikinci kişiyi ve boş kalan sandalyeyi fark eder.'],
            ['Sınav süresi', 'CEnT‑S 140 dakika, IMAT 100 dakika.'],
            ['Yanlış puan götürür', 'Hangi soruyu boş bırakacağını sınavda değil, burada öğren.'],
            ['Puanın sınav biter bitmez', 'Ders ders kaç aldığını ve puanı nerede kaybettiğini gör.']
        ]
    },
    practice: {
        title: ['CEnT‑S ve IMAT soruları.', 'Sınavdaki her soru tipinden.'],
        links: [['Türkçe çözümlü CEnT‑S soruları', '/tr/cents-sinavi-sorulari'], ['IMAT soru bankası', '/imat-question-bank']],
        forms: [
            ['Şekilli sorular', 'Soy ağacı, grafik, devre, hücre.', 'Soy ağacı şekilli CEnT-S sorusu'],
            ['Okuma parçaları', 'Metin de soru da İngilizce, sınavdaki gibi.', 'CEnT-S okuduğunu anlama sorusu ve metni'],
            ['Tablo ve veri', 'Sayıyı tablodan bul, sonra hesapla.', 'Veri tablolu CEnT-S mantık sorusu']
        ]
    },
    explain: {
        title: ['Ayrıntılı çözümler.', 'Adım adım.'],
        text: [
            'Doğru cevaba nasıl gidildiğini satır satır oku. Sonra işaretlediğin şıkkın neden yanlış olduğuna bak.',
            'Hâlâ oturmadıysa o soruyu Doubtster’a sor.'
        ],
        link: ['Doubtster nasıl çalışıyor?', '/doubtster-ai-video-explanations'],
        alts: ['Grafiği ve işlem adımlarıyla çözülmüş bir soru', 'Yanlış şıkların neden yanlış olduğunu anlatan açıklama']
    },
    papers: {
        title: 'Örnek sorular, çıkmış sorular ve sınav rehberleri.',
        cents: {
            title: 'CEnT‑S örnek soruları ve PDF.',
            text: 'CISIA bugüne kadar çıkmış CEnT‑S sorusu yayımlamadı. 2027 formatına göre yazdığımız 32 soruyu Türkçe çözümleriyle çalış.',
            links: [['Soruları çöz', '/tr/cents-sinavi-sorulari'], ['PDF’i indir', '/pdf/cents-sinavi-ornek-sorular-2027.pdf']],
            sections: ['Okuma', 'Matematik', 'Metin ve veri', 'Biyoloji', 'Kimya', 'Fizik']
        },
        imat: { title: 'IMAT çıkmış sorular, 2016–2026.', text: 'Her yılın sınavı PDF olarak, cevaplarıyla.', link: ['Sınavları aç', '/imat-past-papers'] },
        score: {
            title: 'IMAT puan hesaplama.',
            text: 'Doğru ve yanlış sayını gir, 2026 taban puanlarıyla karşılaştır.',
            link: ['Puanını hesapla', '/tr/imat#puan-hesaplama'],
            marks: [['Doğru', '+1,5'], ['Yanlış', '−0,4'], ['Boş', '0']]
        },
        tolc: {
            title: 'TOLC 2027. Rehber, konular ve sınav tarihleri.',
            text: 'Bölümünün hangi TOLC’u istediğine bak, sınavını ona göre planla.',
            links: [['TOLC rehberi', '/tolc-exam-ultimate-guide-2027'], ['TOLC konuları', '/tolc-syllabus-2027'], ['TOLC denemesi', '/tolc-mock-test-free-2027']],
            tests: [['TOLC‑I', 'Mühendislik'], ['TOLC‑E', 'İktisat'], ['TOLC‑F', 'Eczacılık'], ['TOLC‑SU', 'Beşeri bilimler'], ['TOLC‑B', 'Biyoloji']]
        }
    },
    shop: {
        title: 'Hazırlık kitapları ve deneme paketleri.',
        price: (n) => `${String(Number.isInteger(n) ? n : n.toFixed(2)).replace('.', ',')} €`,
        packs: {
            'cent-s-mock-ladder-5-full-length-mock-tests-2027': '5 deneme, yeni 2027 formatı',
            'cent-s-international-5-mock-test-series-2027': '5 deneme',
            'cent-s-pulse-mini-5-mock-tests': '5 deneme',
            'cent-s-pulse-practice-10-mock-tests': '10 deneme',
            'cent-s-pulse-complete-15-mock-test-series': '14 deneme hazır, 1’i yolda',
            'cent-s-ultimate-20-mock-test-bundle-2027': '19 deneme hazır, 1’i yolda'
        },
        mocks: {
            title: 'CEnT‑S deneme paketleri',
            text: 'PDF olarak 5 ile 20 arası tam deneme. Cevap anahtarı ve çözümler içinde.',
            link: 'Tüm deneme paketleri',
            alt: (name) => `CEnT-S ${name} deneme paketi`
        },
        imat: {
            title: 'IMAT 2027 kitapları',
            text: (each, all) => `Beş konu kitabı, İngilizce. Toplam 543 sayfa ve 1.016 soru. Tanesi ${each}, beşi birden ${all}.`,
            links: ['Beşini birden al', 'IMAT kitaplarına bak'],
            alt: (name) => `IMAT 2027 kitabı: ${name}`
        },
        cents: {
            title: 'CEnT‑S 2027 kitapları',
            text: (each, all) => `Altı konu kitabı, İngilizce. Toplam 707 sayfa ve 465’ten fazla çözümlü soru. Tanesi ${each}, altısı birden ${all}.`,
            links: ['Altısını birden al', 'CEnT‑S kitaplarına bak'],
            alt: (name) => `CEnT-S 2027 kitabı: ${name}`
        }
    },
    courses: {
        title: ['CEnT‑S ve IMAT video dersleri.', 'İngilizce anlatım.'],
        link: 'Tüm kurslar',
        open: 'Açık',
        soon: 'Yakında',
        alt: (name) => `${name} video kursu`,
        names: {
            'cent-s-2026-video-course': 'CEnT‑S Metin ve Veri Soruları',
            'imat-2026-course': 'IMAT 2027 Tam Kurs',
            'biology-cent-s-2026-course': 'CEnT‑S Biyoloji',
            'chemistry-course': 'CEnT‑S Kimya',
            'mathematics-cent-s2026-course': 'CEnT‑S Matematik',
            'physics-cent-s-2027-course': 'CEnT‑S Fizik'
        }
    },
    table: {
        title: ['CEnT‑S 2027 ve IMAT 2027.', 'Tarih, konu ve format.'],
        head: ['CEnT‑S 2027', 'IMAT 2027'],
        rows: [
            ['Hangi bölümler', ['Mühendislik, fen bilimleri, iktisat, eczacılık'], ['Tıp, diş hekimliği, veterinerlik']],
            ['Sınav tarihi', ['Ocak – Eylül 2027', 'Beş dönem, her dönemde bir hak'], ['Eylül 2027 bekleniyor', 'Yılda bir kez, tarih henüz açıklanmadı']],
            ['Kayıt', ['CISIA sitesinden, 55 euro', 'Türkiye’den evden girebiliyorsun'], ['Universitaly’den', '2026’da 26 Ağustos – 9 Eylül, 130 euro']],
            ['Soru ve süre', ['65 soru, 140 dakika'], ['60 soru, 100 dakika']],
            ['Puanlama', ['Doğru +1, yanlış −0,25, boş 0'], ['Doğru +1,5, yanlış −0,4, boş 0']],
            ['Konular', ['Okuma, matematik, metin ve veri, biyoloji, kimya, fizik'], ['Biyoloji, kimya, fizik, matematik, mantık, okuma ve genel kültür']]
        ],
        more: 'Devamı',
        links: [
            [['Sınav rehberi', HUB], ['Tarihler', '/tr/cents-sinav-tarihleri'], ['Sorular', '/tr/cents-sinavi-sorulari']],
            [['Konular', '/tr/imat#konular'], ['Taban puanlar', '/tr/imat#siralama'], ['Başvuru', '/tr/imat#basvuru']]
        ]
    },
    app: {
        title: 'Hazırlığın telefonunda.',
        text: 'Sorular, denemeler, dersler ve kitaplar tek uygulamada. Aynı hesapla gir, kaldığın yerden devam et.',
        link: 'Uygulamaya bak',
        alts: ['Sınava kalan haftaları ve günlük seriyi gösteren ItaloStudy uygulaması ana ekranı', 'ItaloStudy uygulamasında derslere bölünmüş çalışma planı']
    },
    students: {
        title: 'Öğrencilerimizin okuduğu üniversiteler',
        rating: ['Trustpilot’ta 4,5', '100’den fazla yorum', '5 üzerinden 4,5 yıldız'],
        universities: ['Roma Sapienza Üniversitesi', 'Milano Üniversitesi', 'Bologna Üniversitesi', 'Pavia Üniversitesi', 'Padova Üniversitesi'],
        story: {
            quote: '“ItaloStudy’nin yöntemi hazırlığımı baştan aşağı değiştirdi. Başta hiç emin değildim, sonunda en güçlü adaylardan biri oldum.”',
            university: 'Padova Üniversitesi',
            score: ['40/55', 'CEnT‑S puanı, eski 55 soruluk sınavda'],
            video: ['George’un ItaloStudy yorumu', 'George’un video yorumunu oynat', 'ItaloStudy öğrencisi George Sadrish Veliyath']
        },
        reviews: [
            ['“Arayüz sade, denemeler gerçekçi, soru bankası da ana konuların hepsini kapsıyor.”', 'Angelo Fernando'],
            ['“Çözecek bol bol soru var, dersleri de kolay anlaşılıyor.”', 'Devashish Parihar'],
            ['“Bir sürü deneme sınavı var, kaynak konusunda da çok cömertler.”', 'galuh iswardani']
        ],
        note: 'Yorumlar İngilizceden çevrildi.'
    },
    guides: {
        title: ['Ücretsiz rehberler.', 'Sınav kaydından vizeye.'],
        groups: [
            {
                title: 'Türkçe rehberler',
                links: [
                    ['CEnT‑S sınavı rehberi 2027', HUB],
                    ['CEnT‑S sınavı soruları PDF', '/tr/cents-sinavi-sorulari'],
                    ['CEnT‑S deneme sınavı', '/tr/cents-deneme-sinavi'],
                    ['CEnT‑S sınav tarihleri 2027', '/tr/cents-sinav-tarihleri'],
                    ['CEnT‑S’e Türkiye’den kayıt', '/tr/cents-sinav-tarihleri#kayit'],
                    ['CEnT‑S evden sınav kuralları', '/tr/cents-sinav-tarihleri#evden-sinav'],
                    ['IMAT sınavı 2027', '/tr/imat'],
                    ['IMAT puan hesaplama', '/tr/imat#puan-hesaplama'],
                    ['IMAT taban puanları', '/tr/imat#siralama'],
                    ['IMAT konuları ve AYT', '/tr/imat#konular'],
                    ['IMAT mı, CEnT‑S mi?', '/tr/imat#cents-farki'],
                    ['İtalya’da tıp okumak', '/tr/italyada-tip-okumak'],
                    ['YÖK denkliği', '/tr/italyada-tip-okumak#yok-denklik'],
                    ['İtalya öğrenci vizesi', '/tr/italyada-tip-okumak#vize'],
                    ['Türkiye’den İtalya’da okumak', GUIDE]
                ]
            },
            {
                title: 'CEnT‑S, İngilizce',
                links: [
                    ['CEnT‑S konuları 2027', '/cent-s-syllabus-2027'],
                    ['CEnT‑S sınav formatı', '/cent-s-exam-pattern-2027'],
                    ['CEnT‑S sınav ücreti', '/cent-s-exam-fees'],
                    ['CEnT‑S şartları', '/cent-s-eligibility-criteria'],
                    ['CEnT‑S taban puanları', '/cent-s-cutoff-2027'],
                    ['CEnT‑S tam deneme', '/cent-s-mock'],
                    ['CEnT‑S kitapları', '/best-books-for-cent-s-2027'],
                    ['CEnT‑S kitap PDF’leri', '/cent-s-exam-preparation-book-pdf-free-download'],
                    ['6 aylık çalışma planı', '/cent-s-preparation-strategy-2027'],
                    ['Türk öğrenciler için CEnT‑S', '/cent-s-for-turkish-students']
                ]
            },
            {
                title: 'IMAT, İngilizce',
                links: [
                    ['IMAT konuları 2027', '/imat-syllabus-2027'],
                    ['IMAT 2027 sınav tarihi', '/imat-exam-dates-2027'],
                    ['IMAT kaydı', '/imat-registration-2027'],
                    ['IMAT çıkmış sorular', '/imat-past-papers'],
                    ['IMAT soru bankası', '/imat-question-bank'],
                    ['IMAT deneme sınavı', '/imat-mock'],
                    ['IMAT puan hesaplayıcı', '/imat-score-calculator'],
                    ['IMAT taban puan tahmini', '/imat-cutoff-estimator'],
                    ['IMAT kitapları', '/imat-preparation-books'],
                    ['90 günlük çalışma planı', '/imat-preparation-strategy-2027']
                ]
            },
            {
                title: 'İtalya ve TOLC, İngilizce',
                links: [
                    ['İtalya’da okumak 2027', '/study-in-italy-guide-2027'],
                    ['İtalya üniversiteleri', '/study-in-italy/universities-2027'],
                    ['Harçlar ve burslar', '/study-in-italy/tuition-fees-2027'],
                    ['Universitaly ön kayıt', '/universitaly-pre-enrollment-guide'],
                    ['IELTS’siz İtalya', '/study-in-italy/without-ielts'],
                    ['Başvuru adımları', '/study-in-italy/how-to-apply'],
                    ['TOLC rehberi 2027', '/tolc-exam-ultimate-guide-2027'],
                    ['TOLC sınav tarihleri', '/tolc-exam-dates-2027'],
                    ['TIL‑I (Politecnico di Torino)', '/til-i-exam-guide-2027']
                ]
            }
        ]
    },
    faq: {
        title: 'Öğrencilerin sorduğu sorular',
        link: 'Bize yaz',
        items: [
            { question: 'CEnT-S (cents) sınavı nedir?', answer: 'CEnT-S, İtalyan devlet üniversitelerinde İngilizce mühendislik, fen, iktisat ve eczacılık gibi bölümlere girmek için yapılan sınav. 65 soru, 140 dakika. Kayıt CISIA’nın sitesinden yapılıyor ve her giriş 55 euro.', link: ['CEnT‑S sınavı rehberi', HUB] },
            { question: 'Ücretsiz CEnT-S deneme sınavı var mı?', answer: 'Var. Sitede üyelik istemeyen, süreli, 20 soruluk bir mini deneme bulunuyor. Ücretsiz hesap açarsan bir tam deneme ve her gün beş soru da çözebiliyorsun.', link: ['CEnT‑S deneme sınavı', '/tr/cents-deneme-sinavi'] },
            { question: 'CEnT-S çıkmış sorular nerede bulunur?', answer: 'Hiçbir yerde. CISIA geçmiş sınavları yayımlamıyor, o yüzden “çıkmış sorular” diye satılan dosyalara para verme. Elindeki en yakın kaynak, aynı formatta yazılmış örnek sorular.', link: ['CEnT‑S örnek soruları ve PDF', '/tr/cents-sinavi-sorulari'] },
            { question: 'CEnT-S sınavına Türkiye’den girebilir miyim?', answer: 'Evet, evden. Kameralı bir dizüstü bilgisayar, odayı gösterecek ikinci bir cihaz ve boş bir oda gerekiyor. Politecnico di Torino ise yalnızca merkezde yapılan sınavı kabul ediyor.', link: ['Evden sınav kuralları', '/tr/cents-sinav-tarihleri#evden-sinav'] },
            { question: 'IMAT sınavı nedir?', answer: 'IMAT, İtalyan devlet üniversitelerinde İngilizce tıp, diş hekimliği ve veterinerlik okumak için girilen sınav. 60 soru, 100 dakika. Yılda bir kez yapılıyor ve Türkiye’de de sınav yeri açılıyor.', link: ['IMAT sınavı', '/tr/imat'] },
            { question: 'IMAT 2027 ne zaman?', answer: 'Tarih henüz açıklanmadı, Eylül 2027 bekleniyor. Son sınav 29 Eylül 2026’daydı.', link: ['IMAT takvimi', '/tr/imat#tarihler'] },
            { question: 'IMAT puanı nasıl hesaplanır?', answer: 'Her doğru 1,5 puan kazandırır, her yanlış 0,4 puan götürür, boş bırakılan soru puanı değiştirmez. 60 sorunun hepsini doğru yaparsan 90 alırsın.', link: ['IMAT puan hesaplama', '/tr/imat#puan-hesaplama'] },
            { question: 'İtalya’da okumak için YKS’ye girmem gerekiyor mu?', answer: 'Üniversite seni YKS puanına göre sıralamıyor. Ama İtalya’nın İstanbul Başkonsolosluğu öğrenci vizesi için o yılın TYT ve AYT sonuç belgesini istiyor, bu yüzden YKS’ye gir.', link: ['Kabul şartları', '/tr/italyada-tip-okumak#sartlar'] },
            { question: 'İtalya’dan alınan tıp diplomasına YÖK denklik veriyor mu?', answer: 'Şarta bağlı. Üniversiten, okula başladığın yıl YÖK’ün kabul ettiği sıralamaların en az ikisinde ilk 1000’deyse YKS sırası aranmıyor. Değilse ve liseyi Türkiye’de bitirdiysen, tıp için o yıl SAY’da ilk 50.000’e girmiş olman gerekiyor.', link: ['YÖK denkliği', '/tr/italyada-tip-okumak#yok-denklik'] },
            { question: 'İtalya’da burslu okunur mu?', answer: 'Evet. Devlet üniversitesinde harç ailenin gelirine göre hesaplanıyor. Geliri düşük ailelerin çocukları bölgesel DSU bursuna başvurabiliyor: harç muafiyeti, nakit destek, yurt ve yemekhane.', link: ['Harçlar ve burslar (İngilizce)', '/study-in-italy/tuition-fees-2027'] },
            { question: 'IELTS olmadan İtalya’da okunur mu?', answer: 'Çoğu zaman evet. Birçok üniversite başka bir İngilizce belgesini de kabul ediyor. İstanbul Başkonsolosluğu ise öğrenci vizesinde dört beceriyi ölçen, B2 düzeyinde bir belge istiyor.', link: ['Vize belgeleri', '/tr/italyada-tip-okumak#vize'] },
            { question: 'Denemeler ve sorular Türkçe mi?', answer: 'Sorular İngilizce, çünkü iki sınav da İngilizce yapılıyor. Bu sitedeki örnek sorular ile mini denemenin çözümleri Türkçe. Tam denemeler, kitaplar ve video dersler İngilizce.', link: ['Türkçe çözümlü sorular', '/tr/cents-sinavi-sorulari'] },
            { question: 'ItaloStudy indirim kodu var mı?', answer: 'Var. NEW30 kodu bütün planlarda ve kurslarda yüzde 30 indirim yapıyor. Kodu ödeme ekranındaki kupon kutusuna yaz.', link: ['Planlar ve fiyatlar', '/pricing'] },
            { question: 'ItaloStudy nedir?', answer: 'ItaloStudy, İtalyan üniversitelerine başvuran öğrenciler için online bir sınav hazırlık platformu. CEnT-S, IMAT ve TOLC için deneme sınavları, sorular, çıkmış sorular, kitaplar ve video dersler var.', link: ['Hakkımızda', '/about'] }
        ]
    }
};

const plain = (text) => text.replace(/‑/g, '-');
const both = (title) => plain(title.join(' '));

/** The /tr entry of PAGE_SEO in api/static-seo-router.js: the same text as plain HTML. */
export const homeTrSeo = {
    title: homeTr.seo.title,
    description: homeTr.seo.description,
    canonical: 'https://italostudy.com/tr',
    h1: both(homeTr.intro.title),
    intro: homeTr.intro.text,
    labels: { faqs: homeTr.faq.title, related: 'Rehberler', byline: 'ItaloStudy ekibi tarafından hazırlandı · Son güncelleme: Aralık 2026' },
    table: {
        caption: both(homeTr.table.title),
        headers: ['', ...homeTr.table.head.map(plain)],
        rows: homeTr.table.rows.map(([name, ...cells]) => [name, ...cells.map((cell) => plain(cell.join('. ')))])
    },
    sections: [
        { heading: both(homeTr.exam.title), paragraphs: [homeTr.exam.text, ...homeTr.exam.facts.map(([name, text]) => `${name}: ${text}`)] },
        { heading: both(homeTr.practice.title), paragraphs: homeTr.practice.forms.map(([name, text]) => `${name}: ${text}`) },
        { heading: both(homeTr.explain.title), paragraphs: homeTr.explain.text },
        ...[homeTr.papers.cents, homeTr.papers.imat, homeTr.papers.score, homeTr.papers.tolc].map(({ title, text }) => ({ heading: title, paragraphs: [text] })),
        { heading: homeTr.shop.title, paragraphs: [homeTr.shop.mocks.text] },
        { heading: both(homeTr.courses.title), paragraphs: [Object.values(homeTr.courses.names).join(', ') + '.'] },
        { heading: homeTr.app.title, paragraphs: [homeTr.app.text] },
        { heading: homeTr.students.title, paragraphs: [homeTr.students.universities.join(', ') + '.', homeTr.students.story.quote + ' George Sadrish Veliyath'] }
    ].map(({ heading, paragraphs }) => ({ heading: plain(heading), paragraphs: paragraphs.map(plain) })),
    faqs: homeTr.faq.items.map(({ question, answer }) => ({ question, answer })),
    relatedLinks: homeTr.guides.groups
        .flatMap((group) => group.links)
        .filter(([, href]) => !href.includes('#'))
        .map(([label, href]) => ({ href, label: plain(label) }))
        .concat([{ href: '/pdf/cents-sinavi-ornek-sorular-2027.pdf', label: 'CEnT-S örnek soruları PDF' }, { href: '/pricing', label: 'Planlar ve fiyatlar' }, { href: '/', label: 'ItaloStudy in English' }])
};
