import { parseGuide } from './format.js';

// Guides that are plain HTML files in public/. After a change run: npm run build:guides
const text = {
  'cent-s-exam-fees': `
title: CEnT-S Exam Fees 2027: Cost, Payment and Refunds
description: The CEnT-S costs €55 each time in 2027. How to pay by card or MAV, why there is no refund, what happens if you miss the test, and the other costs to plan for.
badge: €55 per test
h1: CEnT-S Exam Fees 2027: Cost, Payment and Refunds
intro: The CEnT-S costs €55 each time you sit it, at a university or at home. You pay CISIA when you book. There is no refund and no discount for low income.
stats: €55 | each test ; €55 | at home or at a university ; €0 | refund if you cancel ; 5 | tests a year at most
sources: CISIA questions and answers | https://www.cisiaonline.it/cent/tutto-sul-CEnT/faq-CEnT ; Universitaly | https://www.universitaly.it/studenti-stranieri ; Consulate checklist 2026/27 and 2027/28 | https://conscalcutta.esteri.it/wp-content/uploads/2026/06/checklist-studio-2026-2027-2028-NEPAL.pdf
related: CEnT-S registration | /cent-s-registration-process-2027 | Account, ID, photo and booking, step by step ; CEnT-S dates 2027 | /cent-s-important-dates-2027 | The five test windows and result days ; Who can take the CEnT-S | /cent-s-eligibility-criteria | Diploma, age and language rules ; Tuition fees in Italy | /study-in-italy/tuition-fees-2027 | What you pay by family income ; Free CEnT-S mock test | /cent-s-mock | 65 questions in 140 minutes
---
| What | Cost | Who you pay |
| CEnT-S at a university (CEnT@UNI) | €55 | CISIA |
| CEnT-S at home (CEnT@HOME) | €55 | CISIA |
| Sitting it again in the next window | €55 | CISIA |
| Applying to a degree with your score | Set by the university. Many ask nothing or a small fee | The university |
| Universitaly pre-enrolment | Free | Nobody |

> Some websites still say €30, €35 or €50. €35 is the price of the TOLC, the CISIA test for degrees taught in Italian. The CEnT-S is €55.

## Payment | How to pay
You pay at the end of the booking on the CISIA website.

- **Credit or debit card.** The seat is yours as soon as the payment goes through. This is the way for anyone outside Italy.
- **MAV slip.** A paper payment for people with an Italian bank account. It takes longer to arrive, so don't use it near the deadline.

Use a card that is open for payments abroad, and check its limit. If your bank blocks the payment, call it before you try again. Popular dates fill up while you wait. Keep the receipt with your ID.

Bookings close at 14:00 Italian time, some days before the test. The [test calendar](https://testcisia.it/calendario.php?tolc=cents&l=gb&lingua=inglese) shows the day for each date.

## Refunds | No refund, but one free new booking
CISIA doesn't pay the €55 back, for any reason. There is one thing it does. If you miss a test you paid for, you can book one more time without paying again. The new date can be in the same window or a later one, as long as there are seats. If you miss that one too, the money is gone.

You don't need a medical note for this. You do need to be quick, because the best dates go first.

## Low income | Is there a discount for low income?
Not on the test. ISEE, the Italian measure of family income, has no effect on the €55. It matters later, and there it is worth thousands:

- **Tuition.** Public universities charge no tuition under an ISEE of €22,000. Many go higher: €30,000 at Milan Statale and Milan Bicocca, €32,000 at Pavia.
- **DSU scholarship.** For 2026/27 the income limit is €28,339.88. A student living away from home can get up to €7,171.11 a year, plus free tuition.

The [tuition guide](/study-in-italy/tuition-fees-2027) explains how to get an ISEE when your family lives abroad.

## Compared | CEnT-S, TOLC and IMAT fees
| Test | Fee | For |
| CEnT-S | €55 | Engineering, economics, pharmacy and science in English |
| TOLC | €35 | Degrees taught in Italian |
| IMAT | €130 in 2026 | Medicine, dentistry and veterinary medicine in English |

The IMAT fee for 2027 will be in the ministry's decree, expected in August.

## Budget | What else to plan for
The test is the cheapest part. If you live outside the EU, these come after it:

| Cost | Amount |
| Student visa | €50, plus the visa centre's service charge |
| Diploma documents | Translation, apostille and a CIMEA statement or Declaration of Value. Prices depend on your country |
| Money to show for the visa | €10,179.85 for the year. You show it, you don't pay it |
| Regional tax at enrolment | In Lombardy €130, €160 or €190 for 2026/27 |
| Stamp duty | €16 |

Most students sit the CEnT-S once or twice. Two tests are €110. A full [mock test](/cent-s-mock) first is free, and it tells you whether you are ready to pay for the real one.

## Agents | You don't need an agent to book
The CISIA site has an English version and anyone can book. If somebody asks you €100 or €200 for "CEnT-S registration", you are paying for 20 minutes of typing. The [registration guide](/cent-s-registration-process-2027) shows every step, including what to do without an Italian tax code.

? How much is the CEnT-S exam fee in 2027?
= €55 for each test, at a university or at home.

? Can I get my CEnT-S fee back?
= No. If you miss the test you can book once more without paying. After that the fee is lost.

? How many times can I pay and sit the CEnT-S?
= Once in each window. There are five windows for entry in autumn 2027, so five times at most.

? Can I pay the CEnT-S fee from India, Turkey or Nigeria?
= Yes, with a credit or debit card that works for payments abroad.

? Is the CEnT-S fee lower with an ISEE?
= No. ISEE lowers university tuition, not the test fee.

? Do I pay again to send my score to a second university?
= Not to CISIA. One score works for every university that accepts the CEnT-S. A university can have its own application fee.
`,
  'cent-s-for-turkish-students': `
title: CEnT-S for Turkish Students 2027: Exam, Visa, Costs
description: CEnT-S guide for students from Turkey: take it at home, €55 fee, five windows to September 2027, visa papers with TYT and AYT, scholarships and YÖK recognition.
badge: 🇹🇷 For students from Turkey
h1: CEnT-S Exam for Turkish Students 2027: Complete Guide
intro: The CEnT-S opens English-taught engineering, economics, pharmacy and science degrees at Italian public universities. You can sit it at home in Turkey. For medicine you need a different exam, the IMAT.
stats: €55 | each test ; 65 | questions in 140 minutes ; 5 | windows to September 2027 ; 0 | YKS points used in the ranking
sources: CISIA questions and answers | https://www.cisiaonline.it/cent/tutto-sul-CEnT/faq-CEnT ; Universitaly | https://www.universitaly.it/studenti-stranieri ; Italian Consulate General in Istanbul | https://consistanbul.esteri.it/ ; YÖK | https://www.yok.gov.tr/
related: CEnT-S sınavı rehberi (Türkçe) | /blog/cent-s-2027-sinavi-rehberi | The same exam, explained in Turkish ; CEnT-S soruları ve PDF (Türkçe) | /tr/cents-sinavi-sorulari | 32 questions with Turkish solutions ; CEnT-S sınav tarihleri (Türkçe) | /tr/cents-sinav-tarihleri | Dates, booking and home test rules ; İtalya'da tıp okumak (Türkçe) | /tr/italyada-tip-okumak | Medicine, YÖK and the visa ; CEnT-S mock test | /cent-s-mock | 65 questions in 140 minutes
---
> Bu sayfanın konuları Türkçe olarak da var: [sınav soruları ve PDF](/tr/cents-sinavi-sorulari), [deneme sınavı](/tr/cents-deneme-sinavi), [sınav tarihleri ve kayıt](/tr/cents-sinav-tarihleri).

## Exam | The exam in short
| Section | Questions | Minutes |
| Reading | 10 | 30 |
| Mathematics | 15 | 30 |
| Reasoning on texts and data | 15 | 30 |
| Biology | 10 | 20 |
| Chemistry | 10 | 20 |
| Physics | 5 | 10 |

A right answer is 1 point, a wrong one costs 0.25 and a blank is 0. There is no calculator. Each section has its own clock, and you can't go back to one that has closed.

If you prepared for the AYT you know most of the maths and science already. Two things are new. Everything is in English, and the reasoning section has no match in the YKS. Start with those.

The CEnT-S is not for medicine, and it is not the test for architecture. Medicine in English at a public university uses the [IMAT](/imat), once a year in September.

## From Turkey | Taking it from Turkey
You don't have to fly to Italy. CISIA offers the CEnT@HOME, which you sit in your own room. You need:

- A laptop with a working camera. Desktop computers aren't allowed
- A phone or tablet as a second camera
- A quiet room with one door and nobody else in it
- A stable connection without a VPN
- Your passport or ID card

Before you book, read your admission call. Some universities want the test done in a classroom. Politecnico di Torino is one of them for 2027/28. A home test doesn't count there, whatever your score.

You register on the CISIA website. Without an Italian tax code, choose "STATO ESTERO" as your place of birth and tick the box that says you don't have one.

## Dates | Dates that matter from Turkey
| When | What |
| November 2026 to September 2027 | Five CEnT-S windows. One try in each |
| Winter and spring | Universities publish calls. Many close early for non-EU students |
| Spring to summer | [Pre-enrolment on Universitaly](/blog/Universitaly-pre-enrollment-2026-2027-for-non-EU-students) |
| June | YKS. Sit both TYT and AYT |
| 31 October 2027 | Last day to apply for a study visa for 2027/28 |

Aim for a test by May. For 2027/28 Politecnico di Torino lets students who need a visa use tests up to 13 May 2027 only.

## YKS | Do you need YKS?
Not for the ranking. Italian universities don't look at your YKS score. The visa is different. The Italian Consulate General in Istanbul asks for the TYT and AYT result of the same year in the student visa file. So sit the YKS, even if you have already decided on Italy.

The consulate also asks for an English certificate at B2 level that covers all four skills.

## Costs | What it costs
Exchange rates move every week, so these are in euros. Check the rate on the day.

| Cost | Amount |
| CEnT-S | €55 |
| Pre-enrolment on Universitaly | Free |
| Visa | €50, plus the visa centre's service charge |
| Money to show for the visa | €10,179.85 for the year, about €848 a month |
| Tuition at a public university | €0 under an ISEE of €22,000, then it rises with family income |
| Average rent, August 2026 | €704 in Milan, €615 in Rome, €479 in Turin, €447 in Naples |

Older guides say you need €6,000 or €6,500 for the visa. That is no longer enough.

## Scholarships | Scholarships
The main one is the regional DSU scholarship. It looks at family income first, not grades. For 2026/27 the income limit is an ISEE of €28,339.88, and a student living away from home can get up to €7,171.11 a year, free tuition and help with meals and housing. The call usually opens in summer. You need income and property papers from Turkey, translated, for the ISEE.

Start collecting them in spring. This is where most applications go wrong. More in the [tuition and scholarship guide](/study-in-italy/tuition-fees-2027).

## YÖK | YÖK recognition
If you want to use the degree in Turkey, look at YÖK before you choose a university. For some professions YÖK asks for a success ranking in the YKS of the year you start. There is a way around it. The ranking isn't asked if your university is in the top 1,000 in at least two of the lists YÖK uses: ARWU, QS, THE and Leiden.

For medicine the limit is the first 50,000 in SAY. For your own degree, check the current rule on YÖK's site and save the page. Rules change, and the year you enrol is the one that counts.

## Visa | The student visa
1. Get admission, or permission to sit the test, from the university.
2. [Pre-enrol on Universitaly](/universitaly-pre-enrollment-guide) and wait for the confirmation.
3. Book the appointment and prepare the file: passport, pre-enrolment summary, TYT and AYT results, B2 certificate, diploma papers, money, housing, insurance and travel.
4. After you arrive, ask for the residence permit within eight working days.

The consulate's own list is the one that decides. Print it before you start.

? Can I take the CEnT-S in Turkey?
= Yes, at home, with the CEnT@HOME. Check first that your university accepts the home version.

? Is the CEnT-S valid for medicine in Italy?
= No. Medicine in English at public universities uses the IMAT. It also has test centres in Turkey.

? Do I need YKS to study in Italy?
= Not for admission. The consulate asks for that year's TYT and AYT results for the student visa.

? How much money do I need to show for the visa?
= €10,179.85 for one year.

? Is there a CEnT-S guide in Turkish?
= Yes. We have [questions with Turkish solutions](/tr/cents-sinavi-sorulari), a [timed mini test](/tr/cents-deneme-sinavi) and a [page on dates and registration](/tr/cents-sinav-tarihleri).

? Which score do I need?
= It depends on the degree. Some calls set a minimum, such as 20 points for artificial intelligence at Pavia in 2026/27. Others only rank people. See the [CEnT-S cut-off page](/cent-s-cutoff-2027).
`,
  'tolc-med-vs-imat': `
title: TOLC-MED vs IMAT 2027: What Replaced the TOLC-MED
description: The TOLC-MED has ended. For medicine in Italian there is now an open first semester with three national exams. For medicine in English you still sit the IMAT.
badge: Updated for 2027
h1: TOLC-MED vs IMAT 2027: Which One Do You Need?
intro: You can't sit the TOLC-MED any more. Since 2025/26, medicine taught in Italian starts with an open semester and three national exams. Medicine taught in English still uses the IMAT.
stats: 0 | TOLC-MED sessions in 2027 ; 3 | exams in the open semester ; 60 | questions in the IMAT ; 100 | minutes for the IMAT
sources: MUR decree 1005 of 6 August 2026 (IMAT) | https://www.mur.gov.it/it/atti-e-normativa/decreto-ministeriale-n-1005-del-06-08-2026 ; CISIA list of tests | https://www.cisiaonline.it/
related: IMAT exam guide | /imat | Format, dates, seats and scores ; IMAT syllabus 2027 | /imat-syllabus-2027 | Every topic by subject ; IMAT cut-offs | /imat-cutoff-trends-2027 | 2026 scores for every university ; TOLC guide 2027 | /tolc-exam-ultimate-guide-2027 | The TOLC tests that still exist ; IMAT vs CEnT-S | /imat-vs-cents-2027 | Two exams people mix up
---
| | Medicine in Italian | Medicine in English |
| How you get in | Open first semester, then three national exams | IMAT |
| When | Exams at the end of the first semester | One day in September |
| Subjects | Biology, chemistry with basic biochemistry, physics | Biology, chemistry, physics and maths, logic, reading and general knowledge |
| Language | Italian | English |
| Where to register | Universitaly | Universitaly |
| Before | TOLC-MED in 2023, a paper test in 2024 | The IMAT since 2011 |

## Open semester | How the open semester works
In Italian it is called *semestre filtro*. Anyone with a valid diploma can enrol. For the first months everybody studies the same three subjects: biology, chemistry with basic biochemistry, and physics. At the end there is a national exam in each one, on the same day at every university.

Your results put you in a national ranking. If you are high enough you go on in medicine, dentistry or veterinary medicine. If not, you can move to another degree in the same area and keep the credits from the exams you passed.

For 2026/27 the rules are in ministerial decree 941 of 10 July 2026. A new decree sets the details each year, so read the current one before you enrol.

The English-taught degrees are not part of this. They keep the IMAT.

## IMAT | How the IMAT works
The IMAT has 60 questions in 100 minutes, on paper, once a year. A right answer gives 1.5 points, a wrong one takes away 0.4.

| Section | Questions |
| Biology | 23 |
| Chemistry | 15 |
| Physics and maths | 13 |
| Logic | 5 |
| Reading and general knowledge | 4 |

In 2026 it was on 29 September and cost €130. The 2027 date isn't out yet. In the first ranking of 2026 the EU cut-offs ran from 65.1 in Cagliari to 74.9 in Milan.

## Which one | Which route is yours
- **You want to study in English:** the IMAT. It is the only entrance test for English-taught medicine at public universities.
- **You speak Italian well and want to study in Italian:** the open semester.
- **You are from outside the EU and live abroad:** look at the IMAT first. There are places for non-EU students at each university, and you need no Italian to get in. You will learn it later for the hospital years.
- **You are looking at a private university:** neither. Humanitas, San Raffaele, Cattolica and Campus Bio-Medico have their own tests, often in winter and spring.

Can you try both? The open semester starts around September, close to the IMAT. Some students enrol in one and sit the other. Check the current decree and ask the university before you plan on it.

## What happened | What happened to the TOLC-MED
| Year | Medicine in Italian | Medicine in English |
| 2023 | TOLC-MED, run by CISIA | IMAT |
| 2024 | A national paper test, twice | IMAT |
| 2025 | Open semester starts | IMAT |
| 2026 | Open semester | IMAT, 29 September |
| 2027 | Open semester, unless a new decree changes it | IMAT, September expected |

The name TOLC-MED is still on many websites. If a site sells a "TOLC-MED 2027 course", ask what test it prepares you for. The TOLC-VET has gone too.

## CEnT-S | The CEnT-S didn't replace the IMAT
You may read that the CEnT-S is the new IMAT. It isn't. The [CEnT-S](/cent-s) replaced the English version of the other TOLC tests in November 2025. It is for engineering, economics, pharmacy and science degrees in English. No public medical school uses it to admit students to medicine.

## Preparation | How to prepare now
For the IMAT, biology and chemistry are 38 of 60 questions. Start there, then physics and maths. Logic is down to five questions, so a few hours a week are enough. The [past papers](/imat-past-papers) since 2011 are free, and the newest ones show the current style best.

Old TOLC-MED questions in biology, chemistry, physics and maths are still useful practice if you read Italian. The format isn't.

? Does the TOLC-MED still exist?
= No. There are no TOLC-MED sessions. Medicine in Italian now uses the open semester with three national exams.

? Is the IMAT still used in 2027?
= Yes, for medicine, dentistry and veterinary medicine taught in English at public universities.

? Is the IMAT harder than the open semester exams?
= They are hard to compare. The IMAT is one test of 100 minutes in English. The open semester is several months of study in Italian and three exams.

? Can I use the CEnT-S for medicine?
= No. The CEnT-S is for other degrees taught in English.

? Do I need Italian for medicine in English?
= Not to get in. You need it later, because patients in Italian hospitals speak Italian.
`,
  'universitaly-pre-enrollment-guide': `
title: Universitaly Pre-Enrollment 2027: Steps, Documents, Deadlines
description: Universitaly pre-enrolment for 2027/28: who needs it, how to fill it in, which documents to upload, when universities close and the last day to apply for a visa.
badge: For non-EU students
h1: Universitaly Pre-Enrollment Guide 2027: Step by Step
intro: Universitaly is the ministry's website where non-EU students who live abroad ask for a study visa through their university. It is free. Each university has its own closing date, and visa applications for 2027/28 end on 31 October 2027.
stats: Free | always ; 31 Oct 2027 | last day to ask for the visa ; €10,179.85 | to show for the year ; 1 | degree per pre-enrolment
sources: Universitaly procedures for international students | https://www.universitaly.it/studenti-stranieri ; CIMEA statements | https://www.cimea.it/en/statements-of-comparability-and-qualifications-certification.aspx ; Consulate checklist 2026/27 and 2027/28 | https://conscalcutta.esteri.it/wp-content/uploads/2026/06/checklist-studio-2026-2027-2028-NEPAL.pdf
related: How to apply in Italy | /study-in-italy/how-to-apply | The whole route, from the call to enrolment ; Study in Italy guide | /study-in-italy-guide-2027 | Tests, costs and visa on one page ; Study without IELTS | /study-in-italy/without-ielts | What counts as proof of English ; IMAT registration | /imat-registration-2027 | The other form on Universitaly ; Tuition fees | /study-in-italy/tuition-fees-2027 | What you pay by family income
---
## Who needs it | Do you need to pre-enrol?
| You are | Pre-enrolment |
| Non-EU citizen living abroad | Yes |
| Non-EU citizen living in Italy with a valid permit | Usually no. Ask your university |
| EU citizen | No |

> Pre-enrolment is not the IMAT registration. Both are on Universitaly. One is for the visa, the other books the exam. Medicine applicants from outside the EU need both.

## Dates | Dates for 2027/28
The portal usually opens for the new year in spring. After that every university sets its own deadline, and they are far apart. These were the ones for 2026/27:

| University | Closed on |
| Turin, Padua | 15 July 2026 |
| Florence | 31 July 2026 |
| Roma Tre | 15 September 2026 |
| Pisa, Bari, Venice Ca' Foscari | 30 September 2026 |

Expect similar dates in 2027 and check your own. The visa deadline is national. Universitaly gives 31 October 2027 as the last day to apply for a visa for 2027/28.

Don't aim for the last day. The university has to check your file first, and consulates are full from July to September.

## Before you start | What to have ready
- Passport, valid for at least your first year. Some consulates ask for longer
- Passport photo
- School diploma and transcripts, with the translation your university asks for
- A CIMEA statement or a Declaration of Value. The university says which one it takes
- Proof of English or Italian
- The admission letter, if your university gives one first
- For medicine, the certificate or application your university asks for before the IMAT

Upload what you have. Many universities let you pre-enrol while the diploma or the CIMEA statement is on its way. Ask before you assume it.

## Steps | How to fill it in
1. **Make an account** on universitaly.it. Write your name exactly as in your passport.
2. **Start a new pre-enrolment** and pick the academic year. For entry in autumn 2027 it is 2027/28.
3. **Choose the university and the degree.** One degree. The code and the city have to be the right ones.
4. **Add your school or university qualification.**
5. **Say at which consulate you will apply.** It is the one for the place where you live.
6. **Upload the documents** as readable PDF files.
7. **Send it and save the summary.** You will need this paper for the visa.

For each field of the form, and what to write in it, see [Universitaly pre-enrollment for non-EU students](/blog/Universitaly-pre-enrollment-2026-2027-for-non-EU-students). If you want medicine, check the [IMAT pre-enrollment deadlines by university](/blog/imat-2026-pre-enrollment-deadlines-university-guide) too.

## After you send it | What happens next
The university reads your file. It can confirm it, ask for something, or refuse it. When it confirms, the portal passes the file to the consulate you chose. That isn't the visa yet. You still book an appointment and hand in the papers yourself.

Check your email and the portal every few days, including the spam folder. A request for a missing page can cost you two weeks if you don't see it.

## CIMEA or DoV | CIMEA statement or Declaration of Value?
Both explain your foreign diploma to an Italian university. The **CIMEA statement of comparability** is ordered online, on CIMEA's Diplome platform. The office doesn't take new requests between 21 December 2026 and 17 January 2027. The **Declaration of Value** comes from the Italian consulate and can take weeks or months.

By law each university decides how it checks a foreign diploma. If yours accepts either one, the CIMEA statement is usually simpler. Holders of diplomas from many countries can also download a free automatic certificate.

## Visa file | The visa file
Consulates ask for the pre-enrolment summary, €10,179.85 for the year with bank statements, often for six months, a place to stay, health cover, travel, the diploma papers and €50 plus the visa centre's charge. Lists differ from country to country:

- **India:** apostille from the Ministry of External Affairs on your school papers. More in the [India guide](/imat-from-india)
- **Pakistan:** the embassy in Islamabad accepts only apostilled documents since 18 November 2024. More in the [Pakistan guide](/study-medicine-italy-from-pakistan)
- **Bangladesh:** the embassy in Dhaka no longer legalises documents. You use the apostille. More in the [Bangladesh guide](/study-medicine-italy-from-bangladesh)
- **Turkey:** the consulate in Istanbul wants that year's TYT and AYT results. More in the [Turkey guide](/cent-s-for-turkish-students)

## Mistakes | Mistakes that cost a year
- Finishing the pre-enrolment and forgetting to register for the IMAT
- Choosing the Italian version of a degree instead of the English one
- Waiting for the CIMEA statement and missing the university's deadline
- Paying a website for "Universitaly registration"
- Showing €6,000 or €6,500 because an old guide said so

? What is Universitaly pre-enrolment?
= A request you send to one Italian university through the ministry's portal. When the university confirms it, you can apply for the study visa.

? Is Universitaly free?
= Yes. Nobody can charge you for the portal itself.

? When does Universitaly open for 2027/28?
= The exact day isn't out yet. It usually opens in spring. Visa applications for that year close on 31 October 2027.

? Can I pre-enrol at two universities?
= Plan on one degree for the visa. You can apply for admission at several universities before you choose.

? Does pre-enrolment guarantee a visa?
= No. The consulate decides after it has seen your documents.

? Do I pre-enrol before or after the IMAT?
= Before. Non-EU students abroad need the pre-enrolment at the university where they want a medicine seat, and most close it in summer.
`,
  'imat-from-india': `
title: IMAT for Indian Students 2027: Eligibility, NEET, Fees, Visa
description: How to study medicine in Italy from India: IMAT eligibility, whether you need NEET, what NMC asks for, real costs in euros, visa money and the 2027 calendar.
badge: 🇮🇳 For Indian students
h1: IMAT for Indian Students: Complete 2027 Guide
intro: The IMAT is the entrance exam for medicine in English at Italian public universities. Italy doesn't ask for NEET. India does, if you want to come back and practise.
stats: 60 | questions in 100 minutes ; €130 | exam fee in 2026 ; 525 | places for non-EU students in 2026 ; 6 | years of study
sources: MUR decree 1005 of 6 August 2026 | https://www.mur.gov.it/it/atti-e-normativa/decreto-ministeriale-n-1005-del-06-08-2026 ; NMC Foreign Medical Graduate Licentiate Regulations 2021 | https://nmc.org.in/storage/cms/rules-regulation-nmc/yFQCJ2Bf9yZU5zBfLCNUFIFG2E3optNdIAQfas9Z.pdf ; Universitaly | https://www.universitaly.it/studenti-stranieri
related: IMAT vs NEET | /imat-vs-neet | The two exams side by side ; IMAT cut-offs | /imat-cutoff-trends-2027 | Non-EU scores for every university ; IMAT registration | /imat-registration-2027 | Both steps on Universitaly ; IMAT syllabus 2027 | /imat-syllabus-2027 | Every topic by subject ; Tuition fees | /study-in-italy/tuition-fees-2027 | Fees by income and scholarships
---
> **Sit NEET as well.** Italy won't ask for it. The National Medical Commission does, for Indians who study medicine abroad and want to practise in India. Skip it and you may close that door.

## Why Italy | What Italy offers
Medicine at a public university takes six years in English, and the fee depends on your family's income. Under an ISEE of €22,000 tuition is zero. There is one exam a year, the same for everyone.

It isn't easy to get in. In 2026 there were 525 places for non-EU candidates in the whole country. Most universities needed between 70 and 76 points out of 90, and Milan needed 80.6. Plan for 70 or more, and have a second plan.

## Eligibility | Who can apply from India
- Class 12 passed, with 12 years of school in total
- A school certificate that lets you enter university in India
- No upper age limit and no minimum percentage set by the Italian ministry. NMC and some universities have their own rules, so check both
- No IELTS to sit the IMAT. Some universities ask for a B2 certificate when you enrol, and it can break a tie

You choose **one** university. Indian students who live in India are in the non-EU group, and that group is ranked separately at each university. The one you pick matters as much as your score.

## NEET and NMC | NEET, NMC and coming back to India
If you may want to practise in India, check your course against NMC's rules before you enrol. The regulations of 2021 ask for:

| NMC rule | What it means in Italy |
| Course of at least 54 months | Italian medicine is six years |
| Taught in English | Choose an English-taught degree |
| 12 months of internship at the same institution | Ask the university how its clinical training is set up, and get the answer in writing |
| Everything finished within 10 years | Count from the start of the course |
| 12 more months of supervised internship in India | After you return |

You also need NEET, and you sit a licensing exam in India when you come back. At the moment that is the FMGE. NMC published an amendment in 2026, so read the newest text on nmc.org.in. An old blog post isn't enough for a six-year decision.

## Costs | What it costs
| Cost | Amount |
| IMAT fee | €130 in 2026 |
| Universitaly pre-enrolment | Free |
| Visa | €50, plus the visa centre's charge |
| Money to show for the visa | €10,179.85 for the year, about €848 a month |
| Tuition at a public university | €0 under an ISEE of €22,000, more with a higher income |
| Average rent, August 2026 | €704 in Milan, €615 in Rome, €447 in Naples |

Convert at today's rate and add a margin. The rupee price of a year in Italy can change by lakhs between two websites only because of the date they were written.

The DSU scholarship is open to Indian students. For 2026/27 it pays up to €7,171.11 a year to a student living away from home, with free tuition. It depends on family income. You need income and property papers, apostilled and translated.

## Steps | From India to a seat, step by step
1. **Choose one university.** Look at its non-EU seats, last year's cut-off and its closing date. The [cut-off table](/imat-cutoff-trends-2027) has all of them.
2. **Apply on the university's own portal** if it has a pre-evaluation. Some close as early as June.
3. **Prepare your papers.** Class 10 and 12 certificates, apostille from the Ministry of External Affairs, translation if asked, and a CIMEA statement or Declaration of Value.
4. [Pre-enrol on Universitaly](/blog/Universitaly-pre-enrollment-2026-2027-for-non-EU-students) before your university's deadline. In 2026 Turin and Padua closed on 15 July.
5. **Register for the IMAT** on Universitaly. In 2026 it was open from 26 August to 9 September. India had a test centre.
6. **Sit the test.** In 2026 it started at 17:00 in India.
7. **Follow the ranking** and confirm your interest after every update.
8. **Apply for the visa.** The last day for 2027/28 is 31 October 2027.

## Visa | The student visa from India
Applications go through the Italian consulate for your state, usually with a visa centre in between. The file has your passport, the pre-enrolment summary, bank statements, often for six months, the €10,179.85, housing, insurance, travel and your apostilled diploma papers. Each consulate has its own list. Use that one.

The IMAT ranking comes out in late October, close to the visa deadline. Book your appointment as soon as the consulate allows it and ask how it treats students waiting for a seat.

## Universities | Where Indian students have more room
| University | Non-EU seats 2026 | Last non-EU score, first round |
| Messina | 61 | 71.1 |
| Parma (Piacenza) | 50 | 71.5 |
| Marche (Ancona) | 50 | 73.0 |
| Campania Vanvitelli | 50 | 70.7 |
| Naples Federico II | 45 | 74.8 |
| Pavia | 40 | 75.3 |
| Catania | 40 | 69.9 |
| Milan Statale | 15 | 80.6 |

Seats and scores change every year. A small number of seats makes a score jump.

## Prepare | How to prepare after Class 12
You know most of the biology, chemistry and physics from the NEET syllabus. The IMAT adds maths, a little logic, reading and general knowledge. It also has fewer questions, and they often ask you to use an idea instead of remembering a line from NCERT.

- Keep NCERT for the base and add genetics, cell biology and the human body in more depth.
- Do maths every week. Functions, probability and geometry come up, and NEET doesn't test them.
- Sit the [2026 paper](/imat-past-papers) with a clock. That is your real starting point.
- Save one evening a week for logic and reading.

? Do Indian students need NEET for the IMAT?
= Italy doesn't ask for it. If you want to practise in India later, NMC does. Sit both.

? Is an Italian medical degree valid in India?
= It can be, if the course meets NMC's rules on length, language and internship, you have NEET, and you pass the licensing exam in India. Check your university against the current NMC text before you enrol.

? Can I take the IMAT in India?
= Yes. India had a test centre in 2026. The list for 2027 will be in the ministry's decree.

? How much does medicine in Italy cost for an Indian student?
= Tuition at a public university is zero under an ISEE of €22,000 and rises with income. Living costs are the bigger part. The visa asks you to show €10,179.85 for a year.

? What IMAT score do I need from India?
= In the first round of 2026 most universities needed between 70 and 76 for non-EU candidates. Cagliari needed 61.5 and Milan 80.6.

? Can I apply to more than one university?
= Not with the IMAT as a non-EU candidate living abroad. You choose one.
`,
  'study-medicine-italy-from-pakistan': `
title: Study Medicine in Italy from Pakistan 2027: IMAT, PMDC, Visa
description: Medicine in Italy for Pakistani students: IMAT 2027, MDCAT and PMDC registration before you leave, apostille rules in Islamabad, costs and scholarships.
badge: 🇵🇰 For Pakistani students
h1: Study Medicine in Italy from Pakistan: Complete 2027 Guide
intro: Italian public universities teach medicine in English for six years, and tuition follows your family's income. You get in with one exam, the IMAT. If you want to work in Pakistan later, sort out PMDC before you leave.
stats: 60 | questions in 100 minutes ; €130 | exam fee in 2026 ; 525 | places for non-EU students in 2026 ; €0 | tuition under €22,000 ISEE
sources: MUR decree 1005 of 6 August 2026 | https://www.mur.gov.it/it/atti-e-normativa/decreto-ministeriale-n-1005-del-06-08-2026 ; Italian Embassy in Islamabad on apostille | https://ambislamabad.esteri.it/en/news/dall_ambasciata/2024/11/pupblic-notice/ ; Dawn on PMDC rules for students abroad | https://www.dawn.com/news/1999805 ; Universitaly | https://www.universitaly.it/studenti-stranieri
related: IMAT exam guide | /imat | Format, dates, seats and scores ; IMAT cut-offs | /imat-cutoff-trends-2027 | Non-EU scores for every university ; Universitaly pre-enrolment | /universitaly-pre-enrollment-guide | The form you need for the visa ; Tuition and scholarships | /study-in-italy/tuition-fees-2027 | Fees by income and DSU ; IMAT from India | /imat-from-india | The same route from India
---
> **Before you leave, talk to PMDC.** Pakistan now expects students who go abroad for medicine to have the MDCAT and to register with PMDC first, at an institution on its list. If you skip this, you can finish six years and still not be able to get a licence at home.

## IMAT and MDCAT | IMAT and MDCAT
| | IMAT | MDCAT |
| Gets you into | Medicine in English at Italian public universities | Medical colleges in Pakistan |
| Questions | 60 in 100 minutes | Set by PMDC each year |
| Subjects | Biology, chemistry, physics and maths, logic, reading and general knowledge | Biology, chemistry, physics, English and logical reasoning |
| Wrong answers | Minus 0.4 | Check the current PMDC rules |
| When | September | Check the PMDC calendar |

Your FSc work covers most of the IMAT science. Maths is the gap for pre-medical students. Functions, probability and geometry need a few weeks of their own.

## Eligibility | Who can apply
- 12 years of school. FSc pre-medical, or A levels with the equivalence your university asks for
- A diploma that opens university in Pakistan
- No upper age limit and no minimum grade set by the Italian ministry. Universities and PMDC can ask for more
- No IELTS to sit the exam. A B2 certificate can be needed when you enrol, and it helps in a tie

You choose one university, and you are ranked there among the non-EU candidates only.

## PMDC | PMDC and working in Pakistan
Three things decide whether your Italian degree works at home:

1. **MDCAT and PMDC registration before you go.**
2. **A university on PMDC's list.** In July 2026 PMDC said it takes only institutions with ECFMG recognition. Ask PMDC about your exact university and campus, in writing.
3. **The registration exam after you return,** the NRE.

These rules changed in 2026 and may change again. The PMDC website is the source, not an agent.

## Costs | What it costs
| Cost | Amount |
| IMAT fee | €130 in 2026 |
| Universitaly pre-enrolment | Free |
| Visa | €50, plus the visa centre's charge |
| Money to show for the visa | €10,179.85 for the year, about €848 a month |
| Tuition at a public university | €0 under an ISEE of €22,000, more with a higher income |
| Average rent, August 2026 | €615 in Rome, €479 in Turin, €447 in Naples |

We leave out rupee amounts on purpose. The rate changes too fast. Use the one from your bank on the day you plan.

## Scholarships | Scholarships
The DSU scholarship is the one most students from Pakistan live on. It is based on family income. For 2026/27 the limit is an ISEE of €28,339.88 and an ISPE, which counts property, of €61,608.48. A student living away from home can get up to €7,171.11 a year, free tuition and help with meals and housing.

You will need income, property and family papers, with apostille and Italian translation. Begin in spring. Calls open in summer and don't wait for late papers. In the second year you keep the scholarship only if you have passed enough exams.

## Application | How to apply, step by step
1. Pick one university by its non-EU seats, cut-off and deadline.
2. Apply on the university's portal if it has a pre-evaluation.
3. Get your matric and FSc papers apostilled. Since 18 November 2024 the Italian embassy in Islamabad accepts only apostilled documents.
4. Order a CIMEA statement or ask for a Declaration of Value, whichever your university takes.
5. [Pre-enrol on Universitaly](/blog/Universitaly-pre-enrollment-2026-2027-for-non-EU-students) before the university closes.
6. Register for the IMAT. In 2026 it was open from 26 August to 9 September, and Pakistan had a test centre.
7. Sit the test. In 2026 it began at 16:30 in Pakistan.
8. Follow the ranking and confirm your interest after each update.
9. Apply for the visa by 31 October 2027.

## Universities | Universities with more non-EU places
| University | Non-EU seats 2026 | Last non-EU score, first round |
| Messina | 61 | 71.1 |
| Parma (Piacenza) | 50 | 71.5 |
| Marche (Ancona) | 50 | 73.0 |
| Campania Vanvitelli | 50 | 70.7 |
| Naples Federico II | 45 | 74.8 |
| Catania | 40 | 69.9 |
| Cagliari | 18 | 61.5 |

Cagliari was the lowest in 2026, with only 18 places. One strong year is enough to change that.

## Life there | Daily life
Halal shops and restaurants are easy to find in Rome, Milan, Turin, Bologna and Naples, and harder in small towns. Student canteens usually have a meal without meat. You may work up to 20 hours a week on a student permit. Few medical students manage that many. Start Italian in the first year, because your patients will speak it.

? Can Pakistani students study medicine in Italy?
= Yes. You sit the IMAT and compete for the non-EU places at the one university you choose.

? Do I need MDCAT for medicine in Italy?
= Italy doesn't ask for it. PMDC expects it from students who go abroad and want to be licensed in Pakistan later.

? Is an Italian MBBS valid in Pakistan?
= The Italian degree is a six-year medical degree. PMDC recognises it only if you followed its rules: registration before you leave, a university on its list, and the NRE after you return.

? Can I take the IMAT in Pakistan?
= Yes. There was a test centre in 2026. The 2027 list will be in the ministry's decree.

? How much bank balance do I need for the Italy student visa?
= €10,179.85 for one year, usually shown with six months of statements.

? Can I study in Italy for free from Pakistan?
= Tuition can be zero if your family's ISEE is under €22,000. With the DSU scholarship you also get money to live on. You still need to show funds for the visa.
`,
  'study-medicine-italy-from-bangladesh': `
title: Study Medicine in Italy from Bangladesh 2027: IMAT & Visa
description: Medicine in Italy for students from Bangladesh: where to sit the IMAT, apostille through MyGov, the Dhaka embassy, BMDC eligibility, costs and scholarships.
badge: 🇧🇩 For students from Bangladesh
h1: Study Medicine in Italy from Bangladesh: Complete 2027 Guide
intro: Medicine in English at an Italian public university takes six years and tuition follows your family's income. You need the IMAT. There was no test centre in Bangladesh in 2026, so plan a trip.
stats: 60 | questions in 100 minutes ; €130 | exam fee in 2026 ; 0 | IMAT centres in Bangladesh in 2026 ; 525 | places for non-EU students in 2026
sources: MUR decree 1005 of 6 August 2026 | https://www.mur.gov.it/it/atti-e-normativa/decreto-ministeriale-n-1005-del-06-08-2026 ; Italian Embassy in Dhaka | https://ambdhaka.esteri.it/en/servizi-consolari-e-visti/ ; BMDC notice | https://www.bmdc.org.bd/upl/doc/news/NrKaWzqgouEZ.pdf ; Universitaly | https://www.universitaly.it/studenti-stranieri
related: IMAT exam guide | /imat | Format, dates, seats and scores ; IMAT cut-offs | /imat-cutoff-trends-2027 | Non-EU scores for every university ; Universitaly pre-enrolment | /universitaly-pre-enrollment-guide | The form you need for the visa ; Tuition and scholarships | /study-in-italy/tuition-fees-2027 | Fees by income and DSU ; CEnT-S guide | /cent-s | For degrees other than medicine
---
> **Two things have changed.** The embassy in Dhaka stopped legalising documents in June 2025, and Bangladesh now issues apostilles. Guides that tell you to queue at the embassy with your certificates are out of date.

## Exams | IMAT or CEnT-S?
For medicine it is the **IMAT**. It has 60 questions in 100 minutes, once a year, in September. The [CEnT-S](/cent-s) is for engineering, economics, pharmacy and science in English. You can sit that one at home in Bangladesh, but it doesn't open medicine.

| | IMAT | CEnT-S |
| For | Medicine, dentistry, veterinary medicine | Other degrees in English |
| Fee | €130 in 2026 | €55 |
| How often | Once a year | Five windows for 2027/28 |
| From Bangladesh | No centre in 2026 | At home, if your university accepts it |

## Test centre | Where to sit the IMAT
In 2026 there were 25 places abroad and none of them in Bangladesh. The nearest were in India and Pakistan. There were also centres in Dubai, Saudi Arabia and Turkey. You may need a visa for the trip, and seats abroad are limited. Decide early.

The list for 2027 will be in the decree, expected in August. If Dhaka is on it, good. Don't count on it.

## Eligibility | Who can apply
- 12 years of school: SSC and HSC, or O and A levels
- Biology, chemistry, physics and maths at HSC level, because the exam covers all four
- A diploma that opens university in Bangladesh
- No upper age limit and no minimum GPA set by the Italian ministry. BMDC and universities can have their own rules

You choose one university. You compete for its non-EU places only.

## Costs | What it costs
| Cost | Amount |
| IMAT fee | €130 in 2026 |
| Travel to the test centre | Flight, hotel and possibly a visa |
| Universitaly pre-enrolment | Free |
| Student visa | €50, plus the visa centre's charge |
| Money to show for the visa | €10,179.85 for the year, about €848 a month |
| Tuition at a public university | €0 under an ISEE of €22,000, more with a higher income |
| Average rent, August 2026 | €615 in Rome, €479 in Turin, €447 in Naples |

Amounts are in euros because the taka rate moves. Convert on the day you plan.

## BMDC | BMDC and working in Bangladesh
If you want to come back as a doctor, go to BMDC first. It asks students who study medicine abroad for an **eligibility certificate**. After the degree you sit its **Registration Qualifying Examination**. Ask BMDC about your exact university before you accept a place, and keep the answer.

## Documents | Papers and apostille
Bangladesh has been in the Apostille Convention since 30 March 2025. The Ministry of Foreign Affairs issues the apostille, and you apply through the MyGov platform.

1. Collect your SSC and HSC certificates and transcripts.
2. Have them verified by the board if the ministry asks for it.
3. Apply for the apostille.
4. Get an Italian translation if your university wants one.
5. Order a CIMEA statement, or ask your university what it accepts.

Name spellings have to match in every paper. Fix a wrong letter now, not in August.

## Visa | The visa from Dhaka
The order is university, Universitaly, visa. First your university confirms the pre-enrolment. Then you hand in the file: passport, pre-enrolment summary, bank statements, often for six months, €10,179.85, housing, insurance, travel and the apostilled diploma. The last day to apply for 2027/28 is 31 October 2027.

Appointments in Dhaka are hard to get. Look for one as soon as your pre-enrolment is confirmed. Never pay a middleman for a slot. Nobody can sell you a visa.

## Scholarships | Scholarships
The DSU scholarship is open to students from Bangladesh and depends on family income, not on grades, in the first year. For 2026/27 the limits are an ISEE of €28,339.88 and an ISPE of €61,608.48. A student living away from home can get up to €7,171.11 a year with free tuition.

Income and property papers need an apostille and a translation too. Do them together with the school papers and save a trip.

## Timeline | Plan for 2027
| When | What |
| January to March | Check passport and names. Start biology and chemistry |
| April to June | Apostille, translation, university portal, first full mock tests |
| June to July | [Pre-enrol on Universitaly](/blog/Universitaly-pre-enrollment-2026-2027-for-non-EU-students). Some universities closed on 15 July in 2026 |
| August | Read the decree. Choose a test centre. Book travel |
| Late August to early September | Register for the IMAT |
| September | The exam, on a date still to come |
| October | Ranking, enrolment, visa by 31 October |

? Can I take the IMAT in Bangladesh?
= There was no centre in Bangladesh in 2026. The nearest were in India and Pakistan. Check the 2027 decree in August.

? Can I use the CEnT-S for medicine?
= No. It is for other degrees in English. Medicine at public universities needs the IMAT.

? Does the Italian embassy in Dhaka legalise certificates?
= Not since June 2025. You use the apostille from the Ministry of Foreign Affairs.

? Is an Italian medical degree valid in Bangladesh?
= BMDC decides. It asks for an eligibility certificate and, after the degree, its Registration Qualifying Examination.

? How much money do I need to show for the visa?
= €10,179.85 for one year, with bank statements.

? What IMAT score do I need from Bangladesh?
= In the first round of 2026 most universities needed between 70 and 76 points for non-EU candidates.
`,
  'imat-vs-neet': `
title: IMAT vs NEET 2027: Difficulty, Syllabus, Fees and Career
description: IMAT vs NEET compared with 2026 numbers: 60 questions against 180, marking, syllabus, seats, fees, and whether you need NEET to practise in India after Italy.
badge: Compared with 2026 numbers
h1: IMAT vs NEET 2027: Which Medical Exam Should You Choose?
intro: NEET leads to a medical seat in India. The IMAT leads to a medical seat in English at an Italian public university. If you might work in India one day, you need NEET in both cases.
stats: 60 vs 180 | questions ; 100 vs 180 | minutes ; −0.4 vs −1 | for a wrong answer ; 525 | non-EU places in Italy in 2026
sources: MUR decree 1005 of 6 August 2026 | https://www.mur.gov.it/it/atti-e-normativa/decreto-ministeriale-n-1005-del-06-08-2026 ; NEET UG exam pattern | https://collegedunia.com/exams/NEET/exam-pattern ; NMC Foreign Medical Graduate Licentiate Regulations 2021 | https://nmc.org.in/storage/cms/rules-regulation-nmc/yFQCJ2Bf9yZU5zBfLCNUFIFG2E3optNdIAQfas9Z.pdf
related: IMAT for Indian students | /imat-from-india | Eligibility, papers, costs and visa ; IMAT exam guide | /imat | Format, dates, seats and scores ; IMAT syllabus 2027 | /imat-syllabus-2027 | Every topic by subject ; IMAT past papers | /imat-past-papers | Official PDFs since 2011 ; IMAT score calculator | /imat-score-calculator | Turn answers into points
---
| | IMAT 2026 | NEET UG 2026 |
| Opens | Medicine in English at Italian public universities | MBBS and other medical degrees in India |
| Run by | Italian ministry of university (MUR) | National Testing Agency |
| Questions | 60 | 180, all compulsory |
| Time | 100 minutes | 180 minutes |
| Highest score | 90 | 720 |
| Right answer | +1.5 | +4 |
| Wrong answer | −0.4 | −1 |
| Options per question | 5 | 4 |
| Subjects | Biology, chemistry, physics, maths, logic, reading, general knowledge | Biology, chemistry, physics |
| Language | English | English, Hindi and other Indian languages |
| How often | Once a year, September | Once a year |
| Exam fee | €130 | Set by NTA each year |

## Questions | The two papers, subject by subject
| Subject | IMAT | NEET |
| Biology | 23 | 90 (45 botany, 45 zoology) |
| Chemistry | 15 | 45 |
| Physics | 13, with maths | 45 |
| Maths | In the 13 above | None |
| Logic | 5 | None |
| Reading and general knowledge | 4 | None |

In the IMAT, biology and chemistry are 38 of 60 questions. In NEET they are 135 of 180. If your biology is strong you have a head start in both.

## Difficulty | Is the IMAT easier than NEET?
They are hard in different ways.

**NEET is a race.** One question a minute, for three hours, against a huge number of candidates. It rewards NCERT known line by line.

**The IMAT gives you 100 seconds a question** and asks you to think in English. You can't live on memory alone, because questions mix ideas and the paper changes style from year to year. In 2026 half of the 18,368 people who sat it scored 51.2 or less out of 90.

Then there is the number of seats. In 2026 there were 525 places for non-EU candidates. Most universities needed between 70 and 76 points in the first round, about 49 to 52 right answers. Nobody who got one of those seats would call it easy.

## Guessing | Negative marking
In NEET a wrong answer costs a quarter of a right one, and there are four options. In the IMAT it costs a bit more than a quarter, with five options. A blind guess gains nothing on average in the IMAT. Once you can cross out one option, guessing starts to pay. The [scoring guide](/imat-scoring-system) has the maths.

## Syllabus | What overlaps
**In both:** cells, genetics, human physiology, plants, atoms and bonds, equilibrium, acids and bases, organic chemistry, mechanics, heat, fluids and electricity.

**Only in the IMAT:** maths as a subject, logic, reading comprehension, general knowledge.

**Heavier in NEET:** plant and animal classification, ecology detail, long numerical physics.

If you are preparing for NEET, about three hours a week on maths, logic and reading keep the IMAT possible.

## Cost | What each road costs
In Italy, tuition at a public university is zero under an ISEE of €22,000 and rises with your family's income. A scholarship can add up to €7,171.11 a year for 2026/27. Living is the main cost, and the visa asks you to show €10,179.85 for the year.

In India, government colleges cost little and private ones a lot, and the difference is decided by your NEET rank. Check the fee order of your state for the current year.

## Career | Where you can work after
| | After medicine in Italy | After MBBS in India |
| India | NEET, a course that meets NMC rules, a licensing exam, then an internship | Registration after the internship and the exam in force |
| Italy | The Italian licence comes with the degree. You need Italian | Recognition process and Italian |
| Other EU countries | EU rules on recognition, plus the local language | Recognition process in each country |

NMC's 2021 rules for foreign degrees ask for at least 54 months of study in English, a 12-month internship at the same institution, everything done within 10 years, and another 12 months of internship in India. There is a 2026 amendment, so read the newest version.

## Choose | Which one should you choose?
**NEET first,** if you want to live and work in India, or your rank is likely to get you a government seat.

**IMAT too,** if you want to study in Europe, your family income would give you low fees in Italy, and you are ready to learn Italian.

**Both** is what we would do. NEET comes months before the IMAT. You keep the road home open, you know your rank by the time Italian registration starts, and most of the science is the same.

? Is the IMAT easier than NEET?
= It is shorter and has no 180-question sprint, but there are few places for non-EU students. In 2026 most of them went to people with 70 or more out of 90.

? Can I study medicine in Italy without NEET?
= Yes, Italy doesn't ask for it. You need NEET if you want to practise in India later.

? Which has more biology, IMAT or NEET?
= NEET, with 90 questions of 180. The IMAT has 23 of 60, still its largest part.

? Can I prepare for NEET and the IMAT together?
= Yes. Biology, chemistry and physics overlap. Add maths, logic and reading for the IMAT.

? Is the IMAT accepted in India?
= The IMAT isn't used for seats in India. It is only for English-taught medicine at Italian public universities.
`,
  'imat-scoring-system': `
title: IMAT Scoring System 2027: Marks, Cut-offs and Ranking
description: How the IMAT is scored: +1.5, −0.4 and 0, out of 90. When to guess, what 60, 65, 70 and 75 meant in 2026, how the ranking works and what breaks a tie.
badge: Out of 90 points
h1: IMAT Scoring System 2027: Marks, Cut-offs and Ranking
intro: A right answer gives you 1.5 points, a wrong one takes away 0.4, a blank changes nothing. The most you can get is 90. In 2026 a first-round EU seat took between 65.1 and 74.9.
stats: +1.5 | right ; −0.4 | wrong ; 0 | blank ; 90 | highest score
sources: MUR decree 1005 of 6 August 2026 | https://www.mur.gov.it/it/atti-e-normativa/decreto-ministeriale-n-1005-del-06-08-2026 ; Universitaly | https://www.universitaly.it/
related: IMAT score calculator | /imat-score-calculator | Turn answers into points ; IMAT cut-offs | /imat-cutoff-trends-2027 | Every university, 2025 and 2026 ; What score gets you in | /imat-passing-score-explained-2027 | The three numbers people mix up ; IMAT exam pattern | /imat-exam-pattern-2027 | Sections and timing ; IMAT past papers | /imat-past-papers | Official PDFs since 2011
---
## Formula | How to work out your score
Score = right answers × 1.5 − wrong answers × 0.4

Say you get 46 right, 10 wrong and leave 4 blank. That is 69 minus 4, so 65 points. The [score calculator](/imat-score-calculator) does it for you.

| Right | Wrong | Blank | Score |
| 52 | 7 | 1 | 75.2 |
| 49 | 8 | 3 | 70.3 |
| 46 | 10 | 4 | 65.0 |
| 43 | 11 | 6 | 60.1 |

## By section | Points in each section
| Section | Questions | Points |
| Biology | 23 | 34.5 |
| Chemistry | 15 | 22.5 |
| Physics and maths | 13 | 19.5 |
| Logic | 5 | 7.5 |
| Reading and general knowledge | 4 | 6 |

Biology and chemistry are 57 of the 90 points. Older guides give logic and general knowledge a third of the paper. That was true ten years ago, not now.

## What a score means | What a score meant in 2026
First round, medicine, EU ranking:

| Score | In 2026 |
| 75 and above | A seat anywhere |
| 70 to 74 | A seat at most universities. Milan needed 74.9, Sapienza 72.7 and Bicocca 72.2 |
| 66 to 69 | A seat at some. Naples, Padua and Florence needed 68 to 69, Bari and Vanvitelli less than 67 |
| 60 to 65 | No seat in the first round. Some hope as the list moved |
| Below 60 | No seat |

In 2025 everything was about ten points lower. The paper was harder, so everyone scored less, and the cut-offs went down with them. Always compare a score with the cut-offs of its own year.

## Cutoffs | Highest and lowest cut-offs
| | EU ranking 2026 | EU ranking 2025 | Non-EU 2026 |
| Highest | Milan, 74.9 | Milan, 65.8 | Milan, 80.6 |
| Lowest | Cagliari, 65.1 | Cagliari, 54.1 | Cagliari, 61.5 |

The [cut-off page](/imat-cutoff-trends-2027) has all the universities. The [cut-off estimator](/imat-cutoff-estimator) puts your own score next to them.

## Guessing | Should you guess?
Every question has five options. This is what a guess is worth on average:

| Options left | Chance | Average gain |
| 5, a blind guess | 20% | −0.02 |
| 4 | 25% | +0.08 |
| 3 | 33% | +0.23 |
| 2 | 50% | +0.55 |

With no idea at all, leave it blank. If you can cross out even one option, answer. If you are down to two, always answer. A blank between two options is the most expensive habit in this exam.

## Ranking | From score to seat
1. **Scores** come out by code, not by name. In 2026 it took nine days.
2. **The ranking** follows about four weeks after the test. In the EU group it is one national list. Candidates from outside the EU who live abroad are ranked at the one university they chose.
3. **You get the highest choice your score reaches.** In the EU group you can list as many universities as you like, so put them in the order you want.
4. **Assigned** means enrol within four working days, or you lose the seat.
5. **Reserved or waiting** means confirm your interest after every update. Forget once and you are out.
6. **The list moves** as people enrol elsewhere, and cut-offs fall a little each time.

To be on the list at all you need 20 points in the EU group, and more than zero in the non-EU group.

## Ties | If two people have the same score
The decree looks at the sections in order, starting with biology. The person with more points there goes first. An English certificate can also count. It is one more reason to put biology first.

? What is the highest IMAT score?
= 90 points, for 60 right answers.

? What is a good IMAT score?
= In 2026, 70 or more. That was enough for a first-round EU seat at 12 of the 18 medicine programmes.

? Is there negative marking in the IMAT?
= Yes. A wrong answer costs 0.4 points.

? How many questions do I need to get right for 70?
= About 49 right and 8 wrong, with 3 blank.

? Do all sections count the same?
= Every question is worth the same. Biology simply has more of them.

? Can I ask for a remark?
= After the scores you can see your own paper on Universitaly. In 2026 that was on 19 October. The decree explains how to object.
`,
  'imat-preparation-books': `
title: Best IMAT Preparation Books 2027, Subject by Subject
description: Which books to use for the IMAT 2027: biology, chemistry, physics and maths, logic and reading. Matched to the current split of 23, 15, 13, 5 and 4 questions.
badge: For the 2027 split
h1: Best IMAT Preparation Books 2027
intro: You need one good book for each science, the official past papers and a notebook for your mistakes. Below are books that fit the current exam, and how much time each subject deserves.
stats: 23 | biology questions ; 15 | chemistry questions ; 13 | physics and maths questions ; 9 | logic, reading and general knowledge
sources: MUR decree 1005 of 6 August 2026, with the syllabus | https://www.mur.gov.it/it/atti-e-normativa/decreto-ministeriale-n-1005-del-06-08-2026
related: IMAT syllabus 2027 | /imat-syllabus-2027 | Check a book against this list ; IMAT past papers | /imat-past-papers | Official PDFs since 2011 ; IMAT study plan | /imat-preparation-strategy-2027 | Six months or 90 days ; IMAT question bank | /imat-question-bank | Practise by subject ; IMAT mock test | /imat-mock | 60 questions in 100 minutes
---
> There is no official IMAT book. The ministry publishes a list of topics and the past papers. Any book is only a way to learn those topics.

## How to choose | How to choose
- **Look at the syllabus first.** Tick each topic you find in the book. If a quarter is missing, take another one.
- **Use what you have.** NCERT, A level, IB and AP textbooks all cover most of the science. A new book doesn't make up for one you didn't finish.
- **Look at the year.** Older IMAT guides give a third of the space to logic and general knowledge. Today they are 9 of 60 questions.
- **One book for a subject.** Two half-read books are worth less than one read twice.

## Our books | The ItaloStudy IMAT 2027 books
We sell these, so read this section with that in mind. There are five PDFs, one for each part of the exam, with 543 pages and 1,016 questions in all:

- [Biology](https://store.italostudy.com/imat-2027-biology-book-pdf)
- [Chemistry](https://store.italostudy.com/imat-2027-chemistry-book-pdf)
- [Physics and mathematics](https://store.italostudy.com/imat-2027-physics-mathematics-book-pdf)
- [Logical reasoning and problem solving](https://store.italostudy.com/imat-2027-logical-reasoning-problem-solving-book-pdf)
- [Reading skills and general knowledge](https://store.italostudy.com/imat-2027-reading-skills-general-knowledge-book-pdf)

If you buy one only, take the subject where you lose the most points. All five together are in the [complete bundle](https://store.italostudy.com/imat-2027-complete-book-bundle).

## Biology | Biology, 23 questions
**Campbell Biology** (Urry, Cain and others) covers the whole syllabus, and far more than you need. Read the chapters on cells, genetics and the human body. Skip most of ecology.

**Essential Cell Biology** (Alberts and others) is good if cells and DNA are your weak spot. It won't help with the human body.

**An A level or AP biology revision book** is enough if you studied biology at school and need to refresh it.

This is the largest section. Give it a third of your time.

## Chemistry | Chemistry, 15 questions
**A general chemistry school textbook** you already know, or an AP or A level guide. You need atoms, bonds, moles, solutions, acids and bases, redox, equilibrium and basic organic chemistry.

**Organic Chemistry as a Second Language** (David Klein), the first book only, if organic chemistry never made sense to you. The IMAT stays with functional groups and simple reactions, so stop there.

Moles and concentrations come up every year. Do them until they are boring.

## Physics & Math | Physics and maths, 13 questions
**An AP Physics 1 and 2 guide or an A level book** covers mechanics, fluids, heat and electricity.

**For maths** your school book is enough: algebra, functions, logarithms, trigonometry, geometry, probability. Free lessons on Khan Academy fill the gaps.

Students from a biology background skip this section and lose up to 19.5 points. Twelve formulas, learned well, win back many of them.

## Logic | Logic, reading and general knowledge, 9 questions
**Thinking Skills** (Butterworth and Thwaites) teaches arguments and problem solving clearly. Use the first half.

**Old IMAT papers from 2011 to 2022** have hundreds of logic questions, free. This is the best use for them today.

For general knowledge there is no book worth buying. Read a newspaper in English and learn the basic institutions of Italy and the EU.

## Free | Free material
- [Official past papers](/imat-past-papers) from 2011 to 2026
- The [2027 syllabus page](/imat-syllabus-2027), with every topic in English
- The [score calculator](/imat-score-calculator) for your practice papers
- A [free mock test](/imat-mock) and five questions a day with an ItaloStudy account

## Study plan | How to use the books
1. Sit the 2026 paper before you open any book.
2. Rank the subjects by points lost.
3. Read a chapter, close it, then do questions on it the same day.
4. Write down each mistake in one line. Read the list every Sunday.
5. From July, stop reading new chapters. Do papers and go back only to what they show you.

? Which book is best for IMAT preparation?
= No single one. Take one book for each science that covers the official syllabus, and add the past papers.

? Is Campbell Biology enough for the IMAT?
= For biology, more than enough. It has over a thousand pages, so read only the chapters in the syllabus.

? Can I prepare for the IMAT with NCERT books?
= They cover much of the biology, chemistry and physics. Add practice in applying the ideas, plus maths and logic.

? Do I need a book for general knowledge?
= No. General knowledge and reading are four questions together.

? Are older IMAT books still useful?
= For the science, yes. Don't follow their study plans, because the number of questions in each subject has changed.
`,
  'imat-question-bank': `
title: IMAT Question Bank 2027: Practice Questions by Subject
description: Practise for the IMAT 2027 by subject with worked explanations. See sample questions, how much of each subject to do, and when to switch to past papers.
badge: Practice by subject
h1: IMAT Question Bank 2027: Practice Questions by Subject
intro: Choose a subject and practise one topic at a time. Every question has a worked explanation. A free account gives you five questions a day and one full mock test.
stats: 5 | free questions a day ; 1 | free full mock test ; 60 | questions in the exam ; 100 | minutes in the exam
sources: MUR decree 1005 of 6 August 2026 | https://www.mur.gov.it/it/atti-e-normativa/decreto-ministeriale-n-1005-del-06-08-2026
related: IMAT past papers | /imat-past-papers | Official PDFs since 2011 ; IMAT mock test | /imat-mock | 60 questions in 100 minutes ; IMAT syllabus 2027 | /imat-syllabus-2027 | Every topic by subject ; IMAT preparation books | /imat-preparation-books | One book for each subject ; IMAT score calculator | /imat-score-calculator | Turn answers into points
cta: Practise now
---
## Subjects | How much of each subject to practise
Follow the exam. This is the split in the ministry's decree of August 2026:

| Subject | In the exam | Out of every 60 you practise |
| Biology | 23 | 23 |
| Chemistry | 15 | 15 |
| Physics and maths | 13 | 13 |
| Logic | 5 | 5 |
| Reading and general knowledge | 4 | 4 |

Many question banks still have a third of their questions in logic and general knowledge. That was the old exam. If you spend your evenings on those, you are training for 9 questions out of 60.

## Features | What you get
- **Worked explanations.** How to reach the right answer, and why the others are wrong.
- **Questions with diagrams.** Pedigrees, graphs, circuits and cells.
- **Practice by subject and topic,** so you can stay on genetics until it works.
- **Full mock tests** with the real timing and −0.4 for a wrong answer.
- **Marks by subject** after each mock.

Five questions a day are free. The [Global plan](/pricing) opens all of them.

## Samples | Two sample questions
### Biology
Which of these describes what the rough endoplasmic reticulum does?

- A) It makes lipids and steroid hormones
- B) It makes and processes proteins that will be secreted
- C) It breaks down drugs and alcohol
- D) It makes ATP by oxidative phosphorylation
- E) It packs and sorts proteins into vesicles

> **Answer: B.** The rough endoplasmic reticulum is covered with ribosomes, and ribosomes make proteins. A and C describe the smooth endoplasmic reticulum. D is the mitochondrion and E is the Golgi apparatus.

### Logic
A study finds that students who drink coffee before exams score 15% higher on average. A school decides to give out free coffee to raise its results. Which fact weakens this plan the most?

- A) The study was done at a famous university
- B) Tea has caffeine too
- C) The students who drink coffee had also studied more the night before
- D) Caffeine makes some students nervous
- E) The study had 500 students

> **Answer: C.** If the coffee drinkers also studied more, the extra study may be the reason for the higher scores. Then free coffee changes nothing. D is a small problem for some people, but it doesn't explain the result.

## vs Past papers | Question bank or past papers?
| | Question bank | Past papers |
| Best for | Learning a topic | Learning the exam |
| Order | By subject and topic | Mixed, 60 at a time |
| Explanations | For every question | The ministry gives answers only |
| Style | Close to the exam | It is the exam |
| When | From the first month | One at the start, the rest in the last two months |

You need both. The [past papers](/imat-past-papers) are free, and there are only sixteen of them. Don't use them up in January.

## How to use | A week that works
1. **Monday to Thursday:** 20 questions a day on one topic. Read every explanation, also when you were right.
2. **Friday:** the questions you got wrong during the week, again, without looking.
3. **Saturday:** 30 mixed questions in 50 minutes.
4. **Sunday:** write down the three mistakes you made most.

From July, replace Saturday with a full mock test of 100 minutes.

? How many IMAT practice questions are free?
= Five a day with a free account, plus one full mock test.

? Do the questions have explanations?
= Yes. Each one shows how to reach the answer and why the other options are wrong.

? Are these real IMAT questions?
= No. They are practice questions in the style of the exam. The real ones are in the [official past papers](/imat-past-papers).

? Which subject should I practise most?
= Biology, with 23 of the 60 questions, then chemistry with 15. Give physics and maths the next share.

? How many questions should I do before the IMAT?
= There is no magic number. Twenty a day with a proper review for six months beats a hundred a day with none.
`,
  'imat-cutoff-estimator': `
title: IMAT Cut-off Estimator 2027: Compare Your Score by University
description: Enter your IMAT score and see how it compares with the 2025 and 2026 first-round cut-offs at every Italian public university, EU and non-EU.
badge: Real cut-offs, 2025 and 2026
h1: IMAT Cut-off Estimator 2027
intro: Put in your score, or a mock test result, and see where it would have won a seat. The tool uses the real first-round cut-offs. Nobody can know the 2027 ones yet.
sources: Universitaly rankings | https://www.universitaly.it/ ; MUR decree 1005 of 6 August 2026 | https://www.mur.gov.it/it/atti-e-normativa/decreto-ministeriale-n-1005-del-06-08-2026
related: IMAT cut-offs in full | /imat-cutoff-trends-2027 | The whole table, with seats ; IMAT score calculator | /imat-score-calculator | Turn answers into points ; What score gets you in | /imat-passing-score-explained-2027 | The three numbers people mix up ; IMAT scoring system | /imat-scoring-system | Marks, guessing and ranking ; IMAT mock test | /imat-mock | 60 questions in 100 minutes
---
## Cutoffs | What a cut-off is
It is the score of the last person who got a seat. No university sets it in advance. It comes out of three things: how many seats there are, how many people want them, and how hard the paper was that year.

The tool shows first-round cut-offs, from the day the ranking came out. Later they fall as people enrol elsewhere. By how much is different each year, so treat the first round as the safe line.

## Method | Why we don't predict 2027
Earlier versions of this page gave a forecast for each university. We took it out. Between 2025 and 2026 the cut-offs went up by about ten points in one year, because the paper suited more people. No formula built on past years would have seen that coming.

What you can do is compare with two very different years. If your mock score clears both the 2025 and the 2026 line, you are in good shape. If it clears only 2025, you would have needed an unusually hard paper.

## Your target | How to set a target
- **70** would have won an EU seat at 12 of the 18 medicine programmes in 2026, and at all of them in 2025.
- **75** would have won one anywhere in 2026.
- For **non-EU** places most universities needed between 70 and 76 in 2026. Milan needed 80.6 and Cagliari 61.5.

Use the average of your last three timed papers, not your best one. If those were past papers, compare each with the cut-offs of its own year.

## EU vs Non-EU | EU and non-EU cut-offs
**EU group:** EU citizens, and non-EU citizens who live in Italy with a valid permit. One national ranking. List as many universities as you like, in the order you want them.

**Non-EU group:** non-EU citizens who live abroad. You choose one university and compete there only. With 15 or 20 seats, a few strong candidates move the cut-off a lot, so look at the number of seats as well.

? What will the IMAT cut-off be in 2027?
= Nobody knows before the ranking. In the first round of 2026, EU cut-offs went from 65.1 to 74.9. In 2025 they went from 54.1 to 65.8.

? Which university had the lowest IMAT cut-off?
= Cagliari in 2026, with 65.1 in the EU ranking and 61.5 for non-EU candidates.

? What score do I need for Milan?
= Milan Statale needed 74.9 in the EU ranking and 80.6 for non-EU candidates in the first round of 2026.

? Are non-EU cut-offs higher?
= Usually, yes. In 2026 they were higher than the EU ones at almost every university. Cagliari was the exception.

? Do IMAT cut-offs go up every year?
= No. They follow the difficulty of the paper. 2026 was about ten points higher than 2025.
`,
};

/** @type {Record<string, any>} */
export default Object.fromEntries(Object.entries(text).map(([slug, source]) => [slug, parseGuide(slug, source)]));
