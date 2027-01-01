export default async function middleware(request: Request) {
  const url = new URL(request.url);
  const userAgent = request.headers.get('user-agent')?.toLowerCase() || '';

  // Only intercept SOCIAL SHARE preview crawlers that need fast Open Graph cards
  // (WhatsApp, Facebook, Twitter/X, LinkedIn, Telegram, Discord, Slack, Pinterest).
  // Search engines (Googlebot, Bingbot, etc.) MUST pass through to api/static-seo-router
  // to receive full SSR HTML, JSON-LD schemas, and the complete application bundle!
  const isSocialBot = /whatsapp|facebookexternalhit|twitterbot|linkedinbot|telegrambot|slackbot|discordbot|pinterest/i.test(userAgent);
  const isSearchBot = /googlebot|bingbot|duckduckbot|yandex|baiduspider|slurp|crawler|spider/i.test(userAgent);

  // Pass through all non-social-bot requests (regular users AND search engines).
  // Search engines are handled by api/static-seo-router via vercel.json rewrites.
  // This middleware ONLY serves OG/Twitter card HTML for social preview crawlers.
  if (!isSocialBot) {
    return new Response(null, {
      headers: { 'x-middleware-next': '1' },
    });
  }

  const supabaseUrl = 'https://jyjhpqtqbwtxxgijxetq.supabase.co';
  const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp5amhwcXRxYnd0eHhnaWp4ZXRxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc2MTgyNjUsImV4cCI6MjA4MzE5NDI2NX0.5HaHhfgPQbIRKmHZE61ggrtj-lKi5JlBU9tsOfQ_d3c';

  const segments = url.pathname.split('/').filter(Boolean);
  const type = segments[0]; 
  const slug = segments[1];
  const pathKey = segments.join('/');

  // Static SEO Dictionary for Cluster Pages
  const staticSeoMap: Record<string, { title: string, description: string }> = {
    'doubtster-ai-video-explanations': { title: 'ItaloStudy x Doubtster: Watch Any Doubt Explained, Free with Global', description: 'ItaloStudy now includes Doubtster. Ask any question, get a clear answer, and turn it into a short explanation video. Global plan members get 10 free Doubtster credits.' },
    'cent-s-exam-ultimate-guide': { title: 'CEnT-S Exam 2027 Ultimate Guide', description: 'Everything you need to know about the CEnT-S exam for studying in Italy.' },
    'cent-s-syllabus-2027': { title: 'CEnT-S Syllabus 2027 | Full Breakdown', description: 'Detailed breakdown of the CEnT-S 2027 exam syllabus.' },
    'cent-s-exam-pattern-2027': { title: 'CEnT-S Exam Pattern 2027', description: 'Understand the CEnT-S exam structure, scoring, and format.' },
    'cent-s-cutoff-2027': { title: 'CEnT-S Cutoff Trends 2027', description: 'Analyze past cutoff scores and predict 2027 CEnT-S cutoffs.' },
    'cent-s-mock-test-free-2027': { title: 'Free CEnT-S Mock Test 2027', description: 'Take a free, full-length CEnT-S mock exam to test your preparation.' },
    'cent-s-previous-year-papers-pdf': { title: 'CEnT-S Sample Paper and Exam Questions PDF 2027', description: 'Free CEnT-S sample paper with 65 questions, answers and solutions.' },
    'cent-s-preparation-strategy-2027': { title: 'CEnT-S Preparation Strategy 2027', description: 'Proven tips and study plans to ace the CEnT-S exam.' },
    'best-books-for-cent-s-2026': { title: 'Best CEnT-S Preparation Books 2027: 6 Theory Books & 20 Mock Tests | ItaloStudy', description: 'Official ItaloStudy CEnT-S 2027 theory textbooks (707 pages, 465+ practice questions) and Pulse + International mock test series with QR solutions.' },
    'best-books-for-cent-s-2027': { title: 'Best CEnT-S Preparation Books 2027: 6 Theory Books & 20 Mock Tests | ItaloStudy', description: 'Official ItaloStudy CEnT-S 2027 theory textbooks (707 pages, 465+ practice questions) and Pulse + International mock test series with QR solutions.' },
    'cent-s-eligibility-criteria': { title: 'CEnT-S Eligibility Criteria', description: 'Check if you are eligible to take the CEnT-S exam.' },
    'cent-s-registration-process-2027': { title: 'CEnT-S Registration Process 2027', description: 'Step-by-step guide to registering for the CEnT-S exam.' },
    'cent-s-important-dates-2027': { title: 'CEnT-S Exam Dates 2027', description: 'Key deadlines, exam dates, and registration windows for CEnT-S.' },
    'cent-s-difficulty-level-analysis': { title: 'CEnT-S Difficulty Level Analysis', description: 'In-depth analysis of the CEnT-S exam difficulty compared to other exams.' },
    'cent-s-passing-score-explained': { title: 'CEnT-S Passing Score Explained', description: 'What is a good score in CEnT-S? Understanding the scoring system.' },
    'cent-s-mock-landing': { title: 'CEnT-S Mock Exams Simulator', description: 'Practice with our realistic CEnT-S exam simulator.' },

    'imat-exam-ultimate-guide-2027': { title: 'IMAT Exam 2027 Ultimate Guide', description: 'Your complete guide to passing the IMAT and studying medicine in Italy.' },
    'imat-syllabus-2027': { title: 'IMAT Syllabus 2027: Every Topic by Subject', description: 'Every biology, chemistry, physics, maths and logic topic from the ministry\'s official list, in English.' },
    'imat-exam-dates-2027': { title: 'IMAT Exam Dates 2027', description: 'Important dates, deadlines, and timeline for the IMAT 2027 exam.' },
    'imat-registration-2027': { title: 'IMAT Registration 2027 Guide', description: 'How to register for the IMAT exam: Universitaly and payment process.' },
    'imat-exam-pattern-2027': { title: 'IMAT Exam Pattern 2027', description: 'Understand the question format, time limits, and negative marking in IMAT.' },
    'imat-cutoff-trends-2027': { title: 'IMAT Cutoff Trends 2027', description: 'Historical data and cutoff score predictions for Italian medical universities.' },
    'imat-mock-test-free-2027': { title: 'Free IMAT Mock Test 2027', description: 'Practice with a full-length, timed IMAT mock exam for free.' },
    'imat-previous-year-papers-pdf': { title: 'IMAT Previous Year Papers PDF', description: 'Download official IMAT past papers to boost your preparation.' },
    'imat-preparation-strategy-2027': { title: 'IMAT Preparation Strategy 2027', description: 'Expert advice, study plans, and tips to score high on the IMAT.' },
    'imat-best-books-2027': { title: 'Best Books for IMAT 2027', description: 'Top recommended books and resources for IMAT preparation.' },
    'imat-eligibility-criteria-2027': { title: 'IMAT Eligibility Criteria 2027', description: 'Educational requirements and documentation needed for the IMAT exam.' },
    'imat-passing-score-explained-2027': { title: 'IMAT Passing Score Explained', description: 'Understanding how IMAT is scored and what constitutes a competitive score.' },
    'imat-difficulty-analysis-2027': { title: 'IMAT Difficulty Level Analysis', description: 'How hard is the IMAT? A detailed subject-wise difficulty breakdown.' },
    'imat-vs-cents-2027': { title: 'IMAT vs CEnT-S: Which one to choose?', description: 'A detailed comparison between the IMAT and CEnT-S exams.' },

    'tolc-exam-ultimate-guide-2027': { title: 'TOLC Exam 2027 Ultimate Guide', description: 'Everything you need to know about TOLC-E, TOLC-I, and other TOLC exams.' },
    'til-i-exam-guide-2027': { title: 'TIL-I Exam Guide 2027', description: 'Complete preparation guide for the Politecnico di Torino TIL-I engineering exam.' },
    'study-in-italy-guide-2027': { title: 'Study in Italy 2027 Ultimate Guide', description: 'Your roadmap to studying at top Italian universities.' },
    
    'study-in-italy/universities-2027': { title: 'Top English-Taught Universities in Italy 2027', description: 'Discover the best public and private universities in Italy for international students.' },
    'study-in-italy/without-ielts': { title: 'Study in Italy Without IELTS', description: 'How to get admission in Italy without taking the IELTS or TOEFL exams.' },
    'study-in-italy/tuition-fees-2027': { title: 'Tuition Fees & Scholarships in Italy 2027', description: 'A complete breakdown of university fees and DSU scholarships in Italy.' },
    'study-in-italy/how-to-apply': { title: 'How to Apply to Italian Universities', description: 'Step-by-step application guide, pre-enrollment, and visa process for Italy.' },
    
    '': { title: 'ItaloStudy | Free CEnT-S, IMAT & Bocconi Mock Tests & Papers 2027', description: 'Free mock tests for the CEnT-S, IMAT and Bocconi test 2027, with practice questions, sample papers, past papers and books. See exam dates and the syllabus.' },
    'app': { title: 'ItaloStudy App: CEnT-S & IMAT Prep for Android and iPhone', description: 'Practice questions, timed mock tests, video lessons and a study plan for the CEnT-S and IMAT 2027 in one app. Coming soon on Google Play and the App Store.' },
    'it': { title: 'ItaloStudy | Preparazione Gratuita per CEnT-S, IMAT, SAT e IELTS', description: 'Inizia il tuo percorso accademico in Italia con ItaloStudy. Preparazione gratuita con simulazioni illimitate, test ufficiali e supporto all\'ammissione universitaria.' },
    'tr': { title: 'ItaloStudy | CEnT-S, IMAT, SAT ve IELTS İçin Ücretsiz Hazırlık', description: 'ItaloStudy ile İtalya\'daki üniversite giriş sınavlarına ücretsiz hazırlanın ve deneme sınavlarını çözün. CEnT-S, IMAT ve TOLC hazırlık rehberi.' }
  };

  try {
    let title = 'ItaloStudy | Free CEnT-S, IMAT, TOLC & Italian University Prep Platform';
    let description = 'Free preparation for CEnT-S, IMAT, TOLC, TIL-I, SAT & IELTS. Unlimited simulated mock tests, past papers with solutions, cutoff score analyzers & direct admission support for Italian universities.';
    let image = 'https://italostudy.com/square.png';
    let ogType = 'website';
    const canonicalUrl = url.origin + url.pathname; // always clean URL without query params
    let shouldRenderSeo = false;

    if (staticSeoMap[pathKey] !== undefined) {
      title = staticSeoMap[pathKey].title;
      description = staticSeoMap[pathKey].description;
      image = 'https://italostudy.com/square.png';
      shouldRenderSeo = true;
    } else if (type === 'blog' && slug) {
      const response = await fetch(
        `${supabaseUrl}/rest/v1/blog_posts?slug=eq.${slug}&select=title,meta_description,excerpt,featured_image`,
        { headers: { 'apikey': supabaseKey, 'Authorization': `Bearer ${supabaseKey}` } }
      );
      const posts = await response.json();
      const post = posts?.[0];
      if (post) {
        title = post.title;
        description = post.meta_description || post.excerpt || '';
        image = post.featured_image || image;
        ogType = 'article';
        shouldRenderSeo = true;
      }
    } else if (type === 'resources' && slug) {
      const response = await fetch(
        `${supabaseUrl}/rest/v1/exam_resources?slug=eq.${slug}&select=title,description`,
        { headers: { 'apikey': supabaseKey, 'Authorization': `Bearer ${supabaseKey}` } }
      );
      const resources = await response.json();
      const resource = resources?.[0];
      if (resource) {
        title = resource.title;
        description = resource.description || `Download ${resource.title} and other free study materials on ItaloStudy.`;
        ogType = 'article';
        shouldRenderSeo = true;
      }
    }

    if (!shouldRenderSeo) {
      return new Response(null, { headers: { 'x-middleware-next': '1' } });
    }

    // Escape values for safe HTML injection
    const safeTitle = title.replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const safeDescription = description.replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const safeImage = image.replace(/"/g, '&quot;');
    const safeCanonical = canonicalUrl.replace(/"/g, '&quot;');

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-534CETZ7YR"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-534CETZ7YR');
  </script>

  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${safeTitle}</title>
  <meta name="description" content="${safeDescription}">
  <link rel="canonical" href="${safeCanonical}">
  
  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="${ogType}">
  <meta property="og:url" content="${safeCanonical}">
  <meta property="og:title" content="${safeTitle}">
  <meta property="og:description" content="${safeDescription}">
  <meta property="og:image" content="${safeImage}">

  <!-- Twitter -->
  <meta property="twitter:card" content="summary_large_image">
  <meta property="twitter:url" content="${safeCanonical}">
  <meta property="twitter:title" content="${safeTitle}">
  <meta property="twitter:description" content="${safeDescription}">
  <meta property="twitter:image" content="${safeImage}">

  <meta name="robots" content="index, follow">
</head>
<body>
  <header>
    <a href="https://italostudy.com/">ItaloStudy</a>
    <nav>
      <a href="https://italostudy.com/cent-s-exam-ultimate-guide">CEnT-S Guide</a>
      <a href="https://italostudy.com/imat-exam-ultimate-guide-2027">IMAT Guide</a>
      <a href="https://italostudy.com/tolc-exam-ultimate-guide-2027">TOLC Guide</a>
      <a href="https://italostudy.com/courses">Courses</a>
      <a href="https://italostudy.com/resources">Free Resources</a>
    </nav>
  </header>
  <main>
    <h1>${safeTitle}</h1>
    <p>${safeDescription}</p>
    <p><a href="${safeCanonical}">Explore ${safeTitle} on ItaloStudy</a></p>
  </main>
</body>
</html>
    `;

    return new Response(html, {
      headers: {
        'Content-Type': 'text/html',
        'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=43200',
      },
    });
  } catch (error) {
    console.error('Middleware SEO Error:', error);
    return new Response(null, { headers: { 'x-middleware-next': '1' } });
  }
}
