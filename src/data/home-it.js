import { homeEntry } from './home-seo.js';

// Italian text of /it. Same fields as src/data/home-text.ts.
// Used by src/pages/IndexItaly.tsx and, through homeItSeo, by api/static-seo-router.js.
export const homeIt = {
    seo: {
        title: 'Simulazione IMAT e CEnT-S 2027: test, prove passate | ItaloStudy',
        description: 'Simulazione IMAT e CEnT-S gratis con punteggio e soluzioni. Prove IMAT dal 2011, date 2027, programma, punteggi minimi e libri per i corsi in inglese.'
    },
    intro: {
        title: ['Simulazioni IMAT e CEnT‑S.', 'Arriva al test sapendo già com’è.'],
        text: 'Simulazioni, domande spiegate, prove degli anni passati e libri per i test del 2027.',
        button: 'Fai una simulazione gratis',
        whatsapp: 'Entra nel gruppo WhatsApp'
    },
    shortcutsLabel: 'Pagine più usate',
    shortcuts: [
        ['timer', 'Simulazione IMAT', '/it/simulazione-imat'],
        ['papers', 'Prove IMAT passate', '/it/simulazione-imat#prove-anni-passati'],
        ['calculator', 'Calcolo punteggio IMAT', '/it/imat#calcolo-punteggio'],
        ['list', 'Medicina in inglese', '/it/medicina-in-inglese'],
        ['mock', 'Simulazione CEnT‑S', '/it/simulazione-cent-s'],
        ['paper', 'Domande CEnT‑S svolte', '/it/simulazione-cent-s#domande-svolte'],
        ['dates', 'Date CEnT‑S 2027', '/it/cent-s#date'],
        ['book', 'Libri CEnT‑S in PDF', '/cent-s-exam-preparation-book-pdf-free-download']
    ],
    exam: {
        title: ['Simulazioni con webcam accesa.', 'Il tempo scorre come al test.'],
        text: 'CEnT‑S e IMAT dall’inizio alla fine, con i tempi e i punteggi veri.',
        links: [['Simulazione CEnT‑S gratis', '/it/simulazione-cent-s'], ['Simulazione IMAT gratis', '/it/simulazione-imat'], ['Tutti i piani', '/pricing#global-plus']],
        alts: [
            'Una simulazione CEnT-S su ItaloStudy: domanda di ragionamento con figura, tempo rimasto ed elenco delle domande',
            'Pannello di controllo della simulazione con webcam, volto, telefono e schermo'
        ],
        facts: [
            ['Controllo webcam', 'Si accorge di un telefono, di un’altra persona o della sedia vuota.'],
            ['Tempi veri', '140 minuti per il CEnT‑S, 100 per l’IMAT.'],
            ['Gli errori costano', 'Impari qui quando conviene lasciare in bianco.'],
            ['Punteggio subito', 'Vedi i punti per materia e dove li hai persi.']
        ]
    },
    practice: {
        title: ['Domande CEnT‑S e IMAT.', 'In tutte le forme del test.'],
        links: [['Test CEnT‑S di prova', '/cent-s-mock'], ['Banca domande IMAT', '/imat-question-bank']],
        forms: [
            ['Figure', 'Alberi genealogici, grafici, circuiti e cellule.', 'Domanda CEnT-S con un albero genealogico'],
            ['Brani', 'Un testo in inglese, poi la domanda.', 'Domanda CEnT-S di comprensione del testo'],
            ['Tabelle e dati', 'Trova i numeri, poi fai il conto.', 'Domanda CEnT-S di ragionamento con una tabella']
        ]
    },
    explain: {
        title: ['Soluzioni spiegate.', 'Un passaggio alla volta.'],
        text: [
            'Leggi come si arriva alla risposta giusta. Poi guarda perché quella che hai scelto era sbagliata.',
            'Non ti torna ancora? Chiedi a Doubtster di quella domanda.'
        ],
        link: ['Come funziona Doubtster', '/doubtster-ai-video-explanations'],
        alts: ['Una domanda risolta con il grafico e i passaggi', 'Spiegazione del perché ogni opzione sbagliata è sbagliata']
    },
    papers: {
        title: 'Esempi, prove passate e guide ai test.',
        cents: {
            title: 'Esempi di domande CEnT‑S.',
            text: 'Il CISIA non ha pubblicato prove CEnT‑S degli anni passati. Usa le domande di esempio nel formato 2027.',
            links: [['Domande svolte in italiano', '/it/simulazione-cent-s#domande-svolte'], ['Domande in PDF', '/cent-s-exam-preparation-book-pdf-free-download']],
            sections: ['Lettura', 'Matematica', 'Ragionamento', 'Biologia', 'Chimica', 'Fisica']
        },
        imat: { title: 'Prove IMAT dal 2011 al 2026.', text: 'I PDF ufficiali di ogni anno, con le risposte.', link: ['Apri le prove', '/it/simulazione-imat#prove-anni-passati'] },
        score: {
            title: 'Calcolo del punteggio IMAT.',
            text: 'Inserisci risposte giuste e sbagliate e confronta il punteggio con i minimi del 2026.',
            link: ['Calcola il punteggio', '/it/imat#calcolo-punteggio'],
            marks: [['Giusta', '+1,5'], ['Sbagliata', '−0,4'], ['In bianco', '0']]
        },
        tolc: {
            title: 'TOLC 2027. Guida, programma e date.',
            text: 'Guarda quale TOLC chiede il tuo corso e scegli quando farlo.',
            links: [['Guida al TOLC', '/tolc-exam-ultimate-guide-2027'], ['Programma TOLC', '/tolc-syllabus-2027'], ['Simulazioni TOLC', '/tolc-mock-test-free-2027']],
            tests: [['TOLC‑I', 'Ingegneria'], ['TOLC‑E', 'Economia'], ['TOLC‑F', 'Farmacia'], ['TOLC‑SU', 'Studi umanistici'], ['TOLC‑B', 'Biologia']]
        }
    },
    shop: {
        title: 'Libri e pacchetti di simulazioni.',
        price: (n) => `${String(Number.isInteger(n) ? n : n.toFixed(2)).replace('.', ',')} €`,
        packs: {
            'cent-s-mock-ladder-5-full-length-mock-tests-2027': '5 simulazioni, formato 2027',
            'cent-s-international-5-mock-test-series-2027': '5 simulazioni',
            'cent-s-pulse-mini-5-mock-tests': '5 simulazioni',
            'cent-s-pulse-practice-10-mock-tests': '10 simulazioni',
            'cent-s-pulse-complete-15-mock-test-series': '14 pronte, 1 in arrivo',
            'cent-s-ultimate-20-mock-test-bundle-2027': '19 pronte, 1 in arrivo'
        },
        mocks: {
            title: 'Pacchetti di simulazioni CEnT‑S',
            text: 'Da 5 a 20 simulazioni complete in PDF, con risposte e soluzioni.',
            link: 'Tutti i pacchetti',
            alt: (name) => `Pacchetto di simulazioni CEnT-S ${name}`
        },
        bocconi: {
            title: 'Libri per il test Bocconi 2027',
            text: (each, all) => `Un libro in inglese per ogni parte del test. 266 pagine, 322 domande e 7 test di sezione. ${each} l’uno, ${all} tutti e quattro.`,
            links: ['Prendili tutti e quattro', 'Guida al test (in inglese)'],
            alt: (name) => `Libro per il test Bocconi 2027: ${name}`,
            set: 'Tutti e quattro'
        },
        imat: {
            title: 'Libri IMAT 2027',
            text: (each, all) => `Cinque libri di teoria in inglese, 543 pagine e 1.016 domande. ${each} l’uno, ${all} tutti e cinque.`,
            links: ['Prendili tutti e cinque', 'Vedi i libri IMAT'],
            alt: (name) => `Libro IMAT 2027: ${name}`
        },
        cents: {
            title: 'Libri CEnT‑S 2027',
            text: (each, all) => `Sei libri di teoria in inglese, 707 pagine e più di 465 domande svolte. ${each} l’uno, ${all} tutti e sei.`,
            links: ['Prendili tutti e sei', 'Vedi i libri CEnT‑S'],
            alt: (name) => `Libro CEnT-S 2027: ${name}`
        }
    },
    courses: {
        title: ['Video corsi CEnT‑S e IMAT.', 'Lezioni in inglese.'],
        link: 'Tutti i corsi',
        open: 'Aperto',
        soon: 'In arrivo',
        alt: (name) => `Video corso ${name}`,
        names: {
            'cent-s-2026-video-course': 'CEnT‑S Ragionamento su testi e dati',
            'imat-2026-course': 'IMAT 2027 corso completo',
            'biology-cent-s-2026-course': 'CEnT‑S Biologia',
            'chemistry-course': 'CEnT‑S Chimica',
            'mathematics-cent-s2026-course': 'CEnT‑S Matematica',
            'physics-cent-s-2027-course': 'CEnT‑S Fisica'
        }
    },
    table: {
        title: ['CEnT‑S 2027 e IMAT 2027.', 'Date, programma e formato.'],
        head: ['CEnT‑S 2027', 'IMAT 2027'],
        rows: [
            ['Per quali corsi', ['Ingegneria, economia, farmacia e scienze in inglese'], ['Medicina, odontoiatria e veterinaria in inglese']],
            ['Date', ['Da gennaio a settembre 2027', 'Cinque periodi, un tentativo in ciascuno'], ['Settembre 2027, previsto', 'Una volta l’anno. Data non ancora uscita']],
            ['Iscrizione', ['Aperta sul sito CISIA', '55 euro a test'], ['Su Universitaly', 'Nel 2026 dal 26 agosto al 9 settembre, 130 euro']],
            ['Domande e tempo', ['65 domande in 140 minuti'], ['60 domande in 100 minuti']],
            ['Punteggio', ['+1 giusta, −0,25 sbagliata, 0 in bianco'], ['+1,5 giusta, −0,4 sbagliata, 0 in bianco']],
            ['Materie', ['Lettura, matematica, ragionamento, biologia, chimica, fisica'], ['Biologia, chimica, fisica, matematica, logica, lettura e cultura generale']]
        ],
        more: 'Continua a leggere',
        links: [
            [['Programma', '/cent-s-syllabus-2027'], ['Date', '/cent-s-important-dates-2027'], ['Iscrizione', '/cent-s-registration-process-2027']],
            [['Programma', '/imat-syllabus-2027'], ['Date', '/imat-exam-dates-2027'], ['Iscrizione', '/imat-registration-2027']]
        ]
    },
    app: {
        title: 'La preparazione sul telefono.',
        text: 'Domande, simulazioni, lezioni e libri in un’app. Stesso account, e riprendi da dove eri.',
        link: 'Guarda l’app',
        alts: ['Schermata iniziale dell’app ItaloStudy con le settimane che mancano al test', 'Piano di studio nell’app ItaloStudy, diviso per materia']
    },
    students: {
        title: 'I nostri studenti sono a',
        rating: ['4,5 su Trustpilot', 'Più di 100 recensioni', '4,5 stelle su 5'],
        universities: ['Sapienza Università di Roma', 'Università di Milano', 'Università di Bologna', 'Università di Pavia', 'Università di Padova'],
        story: {
            quote: '“Il metodo ItaloStudy ha cambiato la mia preparazione. All’inizio ero incerto, alla fine ero tra i candidati più forti.”',
            university: 'Università di Padova',
            score: ['40/55', 'punti al CEnT‑S, nel vecchio formato da 55 domande'],
            video: ['La recensione di George', 'Guarda la video recensione di George', 'George Sadrish Veliyath, studente ItaloStudy']
        },
        reviews: [
            ['“L’interfaccia è pulita, le simulazioni sono realistiche e le domande coprono tutti gli argomenti principali.”', 'Angelo Fernando'],
            ['“Tante domande per esercitarsi e lezioni facili da capire.”', 'Devashish Parihar'],
            ['“Ha un sacco di simulazioni e in generale è molto generoso con i materiali.”', 'galuh iswardani']
        ],
        note: 'Recensioni tradotte dall’inglese.'
    },
    guides: {
        title: ['Guide gratuite.', 'Dall’iscrizione al test alle tasse.'],
        groups: [
            {
                title: 'IMAT 2027',
                links: [
                    ['Test IMAT 2027', '/it/imat'],
                    ['Simulazione IMAT e prove passate', '/it/simulazione-imat'],
                    ['Medicina in inglese', '/it/medicina-in-inglese'],
                    ['Programma IMAT', '/imat-syllabus-2027'],
                    ['Struttura del test IMAT', '/imat-exam-pattern-2027'],
                    ['Data IMAT 2027', '/imat-exam-dates-2027'],
                    ['Iscrizione IMAT', '/imat-registration-2027'],
                    ['Punteggi minimi IMAT', '/imat-cutoff-trends-2027'],
                    ['Calcolatrice IMAT per materia', '/imat-score-calculator'],
                    ['Libri per l’IMAT', '/imat-preparation-books'],
                    ['Cosa c’è al posto del TOLC‑MED', '/tolc-med-vs-imat']
                ]
            },
            {
                title: 'CEnT‑S 2027',
                links: [
                    ['Test CEnT‑S 2027', '/it/cent-s'],
                    ['Simulazione CEnT‑S e domande svolte', '/it/simulazione-cent-s'],
                    ['Programma CEnT‑S', '/cent-s-syllabus-2027'],
                    ['Struttura del test CEnT‑S', '/cent-s-exam-pattern-2027'],
                    ['Date CEnT‑S 2027', '/cent-s-important-dates-2027'],
                    ['Iscrizione CEnT‑S', '/cent-s-registration-process-2027'],
                    ['Costo del CEnT‑S', '/cent-s-exam-fees'],
                    ['Punteggi minimi CEnT‑S', '/cent-s-cutoff-2027'],
                    ['Libri per il CEnT‑S', '/best-books-for-cent-s-2027'],
                    ['IMAT o CEnT‑S?', '/imat-vs-cents-2027']
                ]
            },
            {
                title: 'TOLC 2027',
                links: [
                    ['Guida TOLC 2027', '/tolc-exam-ultimate-guide-2027'],
                    ['Programma TOLC', '/tolc-syllabus-2027'],
                    ['Date TOLC 2027', '/tolc-exam-dates-2027'],
                    ['Iscrizione TOLC', '/tolc-registration-2027'],
                    ['Punteggi e soglie TOLC', '/tolc-cutoff-trends-2027'],
                    ['Libri per il TOLC', '/tolc-best-books-2027'],
                    ['Politecnico di Torino 2027', '/til-i-exam-guide-2027']
                ]
            },
            {
                title: 'Studiare in Italia',
                links: [
                    ['Guida per studenti stranieri', '/study-in-italy-guide-2027'],
                    ['Preiscrizione Universitaly', '/universitaly-pre-enrollment-guide'],
                    ['Università italiane', '/study-in-italy/universities-2027'],
                    ['Tasse e borse di studio', '/study-in-italy/tuition-fees-2027'],
                    ['Studiare senza IELTS', '/study-in-italy/without-ielts'],
                    ['Come fare domanda', '/study-in-italy/how-to-apply']
                ]
            }
        ]
    },
    faq: {
        title: 'Le domande degli studenti',
        link: 'Scrivici',
        items: [
            { question: 'C’è una simulazione IMAT gratis?', answer: 'Sì. Con un account gratuito fai una simulazione completa e cinque domande al giorno. In più trovi le prove ufficiali degli anni passati in PDF, dal 2011 al 2026.', link: ['Simulazione IMAT', '/it/simulazione-imat'] },
            { question: 'Che cos’è l’IMAT?', answer: 'È il test per i corsi di medicina, odontoiatria e veterinaria in inglese nelle università statali italiane. Sono 60 domande in 100 minuti e si fa una volta l’anno, a settembre.', link: ['Test IMAT', '/it/imat'] },
            { question: 'Quando si fa l’IMAT 2027?', answer: 'La data non è ancora uscita. È probabile settembre 2027. Nel 2026 il test è stato il 29 settembre e il decreto con la data è uscito il 6 agosto.', link: ['Date IMAT', '/imat-exam-dates-2027'] },
            { question: 'Che cos’è il CEnT-S?', answer: 'È il test CISIA per i corsi in inglese di ingegneria, economia, farmacia e scienze. Ha 65 domande in 140 minuti, costa 55 euro e ci si iscrive sul sito del CISIA. Da novembre 2025 ha preso il posto dei TOLC in inglese.', link: ['Test CEnT‑S', '/it/cent-s'] },
            { question: 'CEnT-S o TOLC: quale devo fare?', answer: 'Dipende dalla lingua del corso. Per un corso in inglese di solito serve il CEnT-S, per un corso in italiano il TOLC. Controlla il bando: alcuni corsi accettano tutti e due.', link: ['CEnT‑S o TOLC', '/it/cent-s#cent-s-o-tolc'] },
            { question: 'Il CEnT-S vale per medicina?', answer: 'No. Per medicina in inglese serve l’IMAT nelle università statali, mentre quelle private hanno un loro test. Per medicina in italiano c’è il semestre filtro.', link: ['Medicina in inglese', '/it/medicina-in-inglese'] },
            { question: 'Il TOLC-MED esiste ancora?', answer: 'No. Per i corsi di medicina in italiano dal 2025/26 c’è il semestre filtro: il primo semestre è aperto a tutti e si entra in graduatoria con tre esami nazionali di biologia, chimica e fisica.', link: ['Cosa c’è al posto del TOLC‑MED', '/tolc-med-vs-imat'] },
            { question: 'Come si calcola il punteggio IMAT?', answer: 'Ogni risposta giusta vale 1,5 punti, ogni errore toglie 0,4 e una risposta in bianco vale 0. Il massimo è 90.', link: ['Calcolo punteggio IMAT', '/it/imat#calcolo-punteggio'] },
            { question: 'Quanti punti servono per entrare a medicina in inglese?', answer: 'Nella prima graduatoria del 2026, per i posti UE, i minimi andavano da 65,1 a Cagliari a 74,9 a Milano, su 90. Ogni anno cambiano.', link: ['Punteggi minimi IMAT', '/it/imat#punteggio-minimo'] },
            { question: 'Dove trovo le prove CEnT-S degli anni passati?', answer: 'Il CISIA non le ha pubblicate. La cosa più vicina è una simulazione con le stesse sezioni, gli stessi tempi e lo stesso punteggio.', link: ['Domande CEnT‑S svolte', '/it/simulazione-cent-s'] },
            { question: 'Quanto costa l’università in Italia?', answer: 'Nelle università statali dipende dall’ISEE. Sotto i 22.000 euro non si paga il contributo universitario, e diversi atenei hanno una soglia più alta. Restano la tassa regionale e il bollo.', link: ['Tasse e borse di studio', '/study-in-italy/tuition-fees-2027'] },
            { question: 'Il sito è in italiano?', answer: 'In parte. Questa pagina e le guide principali a IMAT e CEnT-S sono in italiano. Le domande, le simulazioni e i libri sono in inglese, perché i due test si fanno in inglese.', link: ['Tutte le guide', '/resources'] },
            { question: 'C’è un codice sconto?', answer: 'Sì. NEW30 toglie il 30% da tutti i piani e i corsi. Scrivilo nella casella del coupon quando paghi.', link: ['Piani e prezzi', '/pricing'] },
            { question: 'Che cos’è ItaloStudy?', answer: 'È una piattaforma online per preparare i test d’ingresso delle università italiane. Ha simulazioni, domande, prove passate, libri e video corsi per CEnT-S e IMAT, e guide per il TOLC.', link: ['Chi siamo', '/about'] }
        ]
    }
};

/** The /it entry of PAGE_SEO in api/static-seo-router.js: the same text as plain HTML. */
export const homeItSeo = homeEntry(homeIt, {
    canonical: 'https://italostudy.com/it',
    labels: { faqs: homeIt.faq.title, related: 'Guide', byline: 'A cura del team ItaloStudy · Ultimo aggiornamento: dicembre 2026' },
    links: [{ href: '/pricing', label: 'Piani e prezzi' }, { href: '/', label: 'ItaloStudy in English' }]
});
