import SEO from '@/components/SEO';
import PWNavbar from '@/components/home/PWNavbar';
import Footer from '@/components/Footer';
import StoreBadges from '@/components/apple/StoreBadges';
import { A, Img, More, Phone } from '@/components/apple/ui';

const WEEKS = 97;
const NOW = 48;

export default function AppPage() {
    return (
        <div className="min-h-screen bg-white overflow-x-hidden">
            <SEO
                title="ItaloStudy App: CEnT-S & IMAT Prep for Android and iPhone"
                description="Practice questions, timed mock tests, video lessons and a study plan for the CEnT-S and IMAT 2027 in one app. Coming soon on Google Play and the App Store."
                canonicalUrl="https://italostudy.com/app"
                breadcrumbs={[{ name: 'Home', url: 'https://italostudy.com/' }, { name: 'ItaloStudy App', url: 'https://italostudy.com/app' }]}
            />
            <PWNavbar />
            <main className="ap ap-page">
                <div className="ap-sub">
                    <div>
                        <b>ItaloStudy App</b>
                        <nav aria-label="On this page">
                            <a href="#practice">Practice</a><a href="#mocks">Mocks</a><a href="#lessons">Lessons</a><a href="#plan">Study plan</a>
                            <span className="ap-pill">Coming soon</span>
                        </nav>
                    </div>
                </div>

                <section className="ap-hero">
                    <Img src="italostudy-app-icon" alt="ItaloStudy app icon" w={92} h={92} className="ap-icon" eager />
                    <h1>Italy is one exam away.</h1>
                    <p className="ap-lead">Practice, mocks and lessons for the CEnT‑S and IMAT, in one app.</p>
                    <StoreBadges linked={false} />
                    <div className="ap-stage">
                        <div className="ap-ruler" aria-hidden="true">{Array.from({ length: WEEKS }, (_, i) => <i key={i} className={`${i <= NOW ? 'on' : ''} ${i % 6 === 0 ? 'big' : ''}`} />)}</div>
                        <div className="ap-ends" aria-hidden="true"><span>Week 1</span><span>Exam day</span></div>
                        <Phone src="italostudy-app-home" alt="ItaloStudy app home screen: 10 weeks to your exam, today’s questions and the week’s streak" eager />
                    </div>
                </section>

                <section className="ap-black" id="practice">
                    <h2>Every question explains itself.</h2>
                    <p className="ap-lead">Practice by subject and topic. When you finish, open any question and read why the answer is right.</p>
                    <div className="ap-three">
                        <div><h3>Answer.</h3><Phone src="italostudy-app-question" alt="Answering a biology question in the ItaloStudy app" /></div>
                        <div><h3>See why.</h3><Phone src="italostudy-app-solution" alt="The solution to the question, with the reason the answer is right" /></div>
                        <div><h3>Know your score.</h3><Phone src="italostudy-app-result" alt="Practice result with accuracy by topic" /></div>
                    </div>
                </section>

                <section className="ap-grey ap-bento" id="mocks">
                    <div className="ap-w">
                        <h2>All your prep. <span className="ap-g">One place on your phone.</span></h2>
                        <div className="ap-tiles">
                            <div className="ap-tile ap-4 ap-side">
                                <div><h3>Mocks with real timing and real sections.</h3><p>Full CEnT‑S mocks run against the clock, one section at a time, like the exam.</p></div>
                                <Phone src="italostudy-app-mock-test" alt="A timed CEnT-S mock test in the ItaloStudy app" />
                            </div>
                            <div className="ap-tile ap-2"><h3>Watch your scores climb.</h3><p>Every mock lands on one chart.</p><Img src="italostudy-app-mock-scores" alt="Chart of mock test scores rising over six weeks" w={700} h={324} className="ap-cut" /></div>
                            <div className="ap-tile ap-2 ap-dark"><h3>Keep the streak alive.</h3><p>A few questions a day count.</p><Img src="italostudy-app-streak" alt="Seven day study streak" w={708} h={368} className="ap-cut" /></div>
                            <div className="ap-tile ap-4">
                                <h3>Your books, next to your practice.</h3><p>Buy a book in the app and read it there.</p>
                                <div className="ap-covers">
                                    <Img src="imat-biology-book-2027" alt="IMAT 2027 Biology book" w={440} h={660} />
                                    <Img src="imat-chemistry-book-2027" alt="IMAT 2027 Chemistry book" w={440} h={660} />
                                    <Img src="imat-physics-mathematics-book-2027" alt="IMAT 2027 Physics and Mathematics book" w={440} h={660} />
                                </div>
                            </div>
                            <div className="ap-tile ap-3 ap-tall"><h3>Light by day. Dark by night.</h3><Phone src="italostudy-app-home" split="italostudy-app-home-dark" alt="The app home screen, half in light mode and half in dark mode" /></div>
                            <div className="ap-tile ap-3 ap-tall"><h3>See who’s studying this week.</h3><p>A new ranking starts every week.</p><Img src="italostudy-app-weekly-ranking" alt="Weekly student ranking" w={724} h={620} className="ap-cut" /></div>
                        </div>
                    </div>
                </section>

                <section className="ap-black ap-class" id="lessons">
                    <h2>Class, full screen.</h2>
                    <p className="ap-lead">Video courses in maths, physics, chemistry, biology and reasoning. Turn your phone and learn.</p>
                    <div className="ap-land"><Img src="italostudy-app-video-lesson" alt="A CEnT-S reasoning lesson playing full screen in the ItaloStudy app" w={2000} h={924} /></div>
                </section>

                <section className="ap-why ap-plan" id="plan">
                    <div className="ap-w">
                        <div><h2>A plan that ends on exam day.</h2><p>Tell the app your exam, your date and how long you can study. It splits each day between your subjects.</p></div>
                        <Phone src="italostudy-app-study-plan" alt="Study plan for week 7 of 16, with minutes per subject" />
                    </div>
                </section>

                <section className="ap-grey ap-end">
                    <Img src="italostudy-app-icon" alt="" w={112} h={112} className="ap-icon" />
                    <h2>Start tonight in your browser.</h2>
                    <p className="ap-lead">Free gives you 5 practice questions a day and 1 full mock. When the app launches, sign in with the same account.</p>
                    <A to="https://app.italostudy.com/auth" className="ap-btn">Start free</A>
                    <More to="/pricing">See the plans</More>
                    <StoreBadges linked={false} />
                </section>
            </main>
            <Footer />
        </div>
    );
}
