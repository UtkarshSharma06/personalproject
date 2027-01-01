import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { emptyShell } from '../src/data/page-shell.js';
import { nav } from '../src/data/nav.js';

/**
 * Returns a list of related authority page links based on blog slug keywords.
 * Rendered as visible navigation in the SSR shell before React hydration.
 */
function getRelatedLinks(slug) {
  const s = (slug || '').toLowerCase();
  const links = [];

  // Bocconi cluster
  if (s.includes('bocconi')) {
    links.push({ href: '/bocconi', label: 'Bocconi entrance exam 2027' });
    links.push({ href: '/bocconi-mock-test', label: 'Bocconi mock test' });
    links.push({ href: '/bocconi-test-sample-questions-pdf', label: 'Bocconi test sample questions' });
    links.push({ href: '/bocconi-test-math-syllabus', label: 'Bocconi test syllabus and math questions' });
    links.push({ href: '/bocconi-sat-score', label: 'Bocconi SAT and ACT score' });
    links.push({ href: '/bocconi-acceptance-rate', label: 'Bocconi acceptance rate' });
  }

  // CEnT-S cluster
  if (s.includes('cent-s') || s.includes('cents') || s.includes('cent_s')) {
    links.push({ href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' });
    links.push({ href: '/cent-s-syllabus-2027', label: 'CEnT-S Syllabus 2027' });
    links.push({ href: '/cent-s-mock', label: 'Free CEnT-S Mock Test 2027' });
    links.push({ href: '/cent-s-cutoff-2027', label: 'CEnT-S Cutoff Scores 2027' });
    if (s.includes('syllabus') || s.includes('subject')) {
      links.push({ href: '/cent-s-exam-pattern-2027', label: 'CEnT-S Exam Pattern 2027' });
    }
    if (s.includes('mock') || s.includes('practice') || s.includes('test')) {
      links.push({ href: '/cent-s-previous-year-papers-pdf', label: 'CEnT-S Sample Paper and Questions PDF' });
    }
    if (s.includes('registr') || s.includes('date') || s.includes('deadline')) {
      links.push({ href: '/cent-s-registration-process-2027', label: 'CEnT-S Registration Process 2027' });
      links.push({ href: '/cent-s-important-dates-2027', label: 'CEnT-S Exam Dates 2027' });
    }
    if (s.includes('book') || s.includes('resource') || s.includes('material')) {
      links.push({ href: '/best-books-for-cent-s-2027', label: 'Best Books for CEnT-S 2027' });
    }
    if (s.includes('strategy') || s.includes('prep') || s.includes('guide') || s.includes('how')) {
      links.push({ href: '/cent-s-preparation-strategy-2027', label: 'CEnT-S Preparation Strategy 2027' });
    }
  }

  // IMAT cluster
  if (s.includes('imat')) {
    links.push({ href: '/imat', label: 'IMAT Exam Ultimate Guide 2027' });
    links.push({ href: '/imat-syllabus-2027', label: 'IMAT Syllabus 2027' });
    links.push({ href: '/imat-mock', label: 'Free IMAT Mock Test 2027' });
    links.push({ href: '/imat-cutoff-trends-2027', label: 'IMAT Cutoff Scores 2027' });
    if (s.includes('registr') || s.includes('date') || s.includes('deadline')) {
      links.push({ href: '/imat-registration-2027', label: 'IMAT Registration Guide 2027' });
      links.push({ href: '/imat-exam-dates-2027', label: 'IMAT Exam Dates 2027' });
    }
    if (s.includes('strategy') || s.includes('prep') || s.includes('guide') || s.includes('how')) {
      links.push({ href: '/imat-preparation-strategy-2027', label: 'IMAT Preparation Strategy 2027' });
    }
    if (s.includes('book') || s.includes('resource') || s.includes('material')) {
      links.push({ href: '/imat-preparation-books', label: 'Best Books for IMAT 2027' });
    }
    if (s.includes('neet') || s.includes('vs') || s.includes('compar')) {
      links.push({ href: '/imat-vs-cents-2027', label: 'IMAT vs CEnT-S Comparison' });
    }
  }

  // Pre-enrolment for the visa
  if (s.includes('non-eu') || s.includes('enrol')) {
    if (!s.startsWith('universitaly')) links.splice(3, 0, { href: '/blog/Universitaly-pre-enrollment-2026-2027-for-non-EU-students', label: 'Universitaly Pre-Enrollment for Non-EU Students' });
    links.splice(3, 0, { href: '/universitaly-pre-enrollment-guide', label: 'Universitaly Pre-Enrollment Guide 2027' });
  }

  // Study in Italy cluster
  if (s.includes('italy') || s.includes('italian') || s.includes('universit') || s.includes('abroad') || s.includes('europe')) {
    links.push({ href: '/study-in-italy-guide-2027', label: 'Study in Italy 2027 Guide' });
    links.push({ href: '/study-in-italy/universities-2027', label: 'Top Universities in Italy 2027' });
    if (s.includes('ielts') || s.includes('toefl') || s.includes('language') || s.includes('english')) {
      links.push({ href: '/study-in-italy/without-ielts', label: 'Study in Italy Without IELTS' });
    }
    if (s.includes('fee') || s.includes('cost') || s.includes('scholarship') || s.includes('dsu') || s.includes('budget')) {
      links.push({ href: '/study-in-italy/tuition-fees-2027', label: 'Tuition Fees & Scholarships in Italy 2027' });
    }
    if (s.includes('apply') || s.includes('admission') || s.includes('visa') || s.includes('enroll')) {
      links.push({ href: '/study-in-italy/how-to-apply', label: 'How to Apply to Italian Universities' });
    }
  }

  // Always add these as baseline links
  if (!s.includes('imat') && !s.includes('cent-s')) {
    links.push({ href: '/imat', label: 'IMAT Exam Ultimate Guide 2027' });
    links.push({ href: '/cent-s', label: 'CEnT-S Exam Ultimate Guide 2027' });
  }
  links.push({ href: '/resources', label: 'Free Study Resources - ItaloStudy' });
  links.push({ href: '/blog', label: 'ItaloStudy Blog' });

  // Deduplicate by href and cap at 8 links
  const seen = new Set();
  return links.filter(l => {
    if (seen.has(l.href)) return false;
    seen.add(l.href);
    return true;
  }).slice(0, 8);
}


export default async function handler(req, res) {
  // 1. Get slug from URL
  const { slug } = req.query;

  if (!slug) {
    return res.status(400).send('Slug is required');
  }

  // 2. Initialize Supabase
  const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://jyjhpqtqbwtxxgijxetq.supabase.co';
  const supabaseKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_LZduUlJ96GYtgyo0l-iTzw_P-8Glk_v';
  const supabase = createClient(supabaseUrl, supabaseKey);

  // Timeout helper — Supabase must respond within 5 s or we serve a fallback
  const withTimeout = (promise, ms) =>
    Promise.race([
      promise,
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error(`Supabase timeout after ${ms}ms`)), ms)
      ),
    ]);

  try {
    // 3. Fetch Post Data from Supabase (5 s deadline so Googlebot never gets empty HTML)
    const { data: post, error } = await withTimeout(
      supabase
        .from('blog_posts')
        .select('*, blog_categories(name)')
        .eq('slug', slug)
        .eq('status', 'published')
        .single(),
      5000
    );

    // Only "no such row" is a 404. Any other error is temporary and must not tell Google the page is gone.
    if (error && error.code !== 'PGRST116') throw error;

    if (!post) {
      console.error('Post not found:', slug);
      return res.status(404).send('Post not found');
    }

    // 4. Read the PRODUCTION index.html from the Vite build output.
    // IMPORTANT: Must use 'dist/index.html', NOT 'index.html'.
    // The source index.html has <script src="/src/main.tsx"> which doesn't exist in production.
    // Vite build outputs dist/index.html with correct hashed asset paths e.g. /assets/main-AbC.js
    const templatePath = path.join(process.cwd(), 'dist', 'index.html');
    let html = emptyShell(fs.readFileSync(templatePath, 'utf8'));

    // 5. Prepare Data
    const title = post.title || 'Untitled Post';
    const excerpt = post.excerpt || '';
    const featuredImage = post.featured_image || 'https://italostudy.com/logo.png';
    const postUrl = 'https://italostudy.com/blog/' + slug;
    const categoryName = post.blog_categories?.name || 'Education';
    const publishDate = new Date(post.published_at || post.created_at).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    // Process content (mirrors BlogPost.tsx logic)
    const recursiveUnwrap = (val) => {
      if (!val) return '';
      if (typeof val === 'object') {
        return val.body ? recursiveUnwrap(val.body) : JSON.stringify(val);
      }
      if (typeof val === 'string') {
        try {
          const trimmed = val.trim();
          if (trimmed.startsWith('{') && trimmed.includes('"body"')) {
            const parsed = JSON.parse(val);
            return recursiveUnwrap(parsed);
          }
        } catch { }
        return val;
      }
      return String(val);
    };
    const body = recursiveUnwrap(post.content);
    // Strip stray <head>, <title>, <link rel=canonical> from CMS body to avoid dual canonicals
    // but keep the article's own <style> blocks, so the text looks right before React starts
    const headStyles = ((body.match(/<head[\s>][\s\S]*?<\/head>/i) || [''])[0].match(/<style[\s>][\s\S]*?<\/style>/gi) || []).join('\n');
    let cleanBody = body
      .replace(/<head[\s>][\s\S]*?<\/head>/gi, '')
      .replace(/<title[\s>][\s\S]*?<\/title>/gi, '')
      .replace(/<link\s+rel=["']canonical["'][^>]*\/?>/gi, '')
      .replace(/<meta\s+(?:name|property)=["'][^"']*["'][^>]*\/?>/gi, '');
    const processedContent = cleanBody.includes('<') ? cleanBody : cleanBody.replace(/\n/g, '<br />');
    const readTime = Math.max(1, Math.ceil(processedContent.split(/\s+/).length / 225));

    // Build FAQ schema for server-side injection (needed for Google to detect it
    // without executing JavaScript). BlogPost.tsx also injects it client-side via
    // react-helmet, but Google's crawler needs it in the raw HTML response.
    // react-helmet will overwrite/dedup it on hydration so no user-visible duplicate.
    let faqSchemaTag = '';
    if (post.faq_schema && post.faq_schema.length > 0) {
      const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: post.faq_schema
          .filter(f => f.question && f.answer)
          .map(faq => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer }
          }))
      };
      faqSchemaTag = '<script id="ssr-faq-schema" type="application/ld+json">' + JSON.stringify(faqSchema) + '</script>';
    }

    // 6. Inject SEO meta tags — replace the generic index.html values with post-specific ones
    const seoTitle = post.seo_title || title + ' | ItaloStudy Blog';
    const seoDesc = (post.meta_description || excerpt).replace(/"/g, '&quot;');
    const safeTitle = seoTitle.replace(/"/g, '&quot;');
    const safeImage = featuredImage.replace(/"/g, '&quot;');
    const safeUrl = postUrl.replace(/"/g, '&quot;');

    html = html.replace(/<title>.*?<\/title>/, '<title>' + seoTitle + '</title>');
    html = html.replace(/<meta name="description" content=".*?"\s*\/>/, '<meta name="description" content="' + seoDesc + '" />');
    html = html.replace(/<link rel="canonical" href=".*?"\s*\/>/, '<link rel="canonical" href="' + safeUrl + '" />');
    html = html.replace(/<meta property="og:title" content=".*?"\s*\/>/, '<meta property="og:title" content="' + safeTitle + '" />');
    html = html.replace(/<meta property="og:description" content=".*?"\s*\/>/, '<meta property="og:description" content="' + seoDesc + '" />');
    html = html.replace(/<meta property="og:image" content=".*?"\s*\/>/, '<meta property="og:image" content="' + safeImage + '" />');
    html = html.replace(/<meta property="og:url" content=".*?"\s*\/>/, '<meta property="og:url" content="' + safeUrl + '" />');
    html = html.replace(/<meta property="twitter:title" content=".*?"\s*\/>/, '<meta property="twitter:title" content="' + safeTitle + '" />');
    html = html.replace(/<meta property="twitter:description" content=".*?"\s*\/>/, '<meta property="twitter:description" content="' + seoDesc + '" />');
    html = html.replace(/<meta name="twitter:image" content=".*?"\s*\/>/, '<meta name="twitter:image" content="' + safeImage + '" />');

    // Inject FAQ schema into <head> for server-side crawlers
    if (faqSchemaTag) {
      html = html.replace('</head>', faqSchemaTag + '\n</head>');
    }

    // 7. Inject visible SSR content inside #root before React mounts.
    const featuredImgTag = featuredImage
      ? '<img src="' + featuredImage + '" alt="' + title.replace(/"/g, '&quot;') + '" />'
      : '';

    // Build related internal links for this blog post
    // Italian and Turkish articles link to the guides in their own language
    const own = Object.values(nav).find((n) => n.articles.includes(slug));
    const relatedLinks = own ? own.guides : getRelatedLinks(slug);
    const relatedLinksHtml = relatedLinks.length > 0
      ? '<section class="ssr-related-pages">\n      <h2>' + (own ? own.linksHeading : 'Related Pages') + '</h2>\n      <ul>\n' +
        relatedLinks.map(l => '        <li><a href="https://italostudy.com' + l.href + '">' + l.label + '</a></li>').join('\n') +
        '\n      </ul>\n    </section>'
      : '';

    // The default text styles (ssr-page-shell) would override the colours of an article with its own design
    const ownDesign = /<style[\s>]/i.test(headStyles + processedContent);
    const shell = ' class="ssr-page-shell"';
    const ssrContent =
      '<div id="root">\n' +
      '  <article id="ssr-blog-content"' + (ownDesign ? '' : shell) + '>\n' +
      (ownDesign ? '    <div' + shell + '>\n' : '') +
      '    <h1>' + title + '</h1>\n' +
      '    <p>By ItaloStudy Team &bull; ' + publishDate + ' &bull; ' + readTime + ' min read &bull; ' + categoryName + '</p>\n' +
      '    ' + featuredImgTag + '\n' +
      (ownDesign ? '    </div>\n' : '') +
      '    <div class="ssr-article-body">' + headStyles + processedContent + '</div>\n' +
      '    ' + relatedLinksHtml + '\n' +
      '  </article>\n' +
      '</div>';


    html = html.replace('<div id="root"></div>', ssrContent);

    // 8. Send Response
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300');
    return res.status(200).send(html);

  } catch (err) {
    console.error('Blog SSR error:', err);
    // Fallback: serve a minimal but SEO-friendly shell so Googlebot gets something
    // meaningful even if Supabase is unavailable. React will hydrate on the client.
    try {
      let fallback = emptyShell(fs.readFileSync(path.join(process.cwd(), 'dist', 'index.html'), 'utf8'));
      const safeSlug = (slug || '').replace(/[^a-z0-9-]/gi, '-');
      const fallbackTitle = safeSlug
        .split('-')
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
      // Inject a minimal canonical + title so Googlebot at least sees the right URL
      fallback = fallback.replace(
        /<title>.*?<\/title>/,
        `<title>${fallbackTitle} | ItaloStudy Blog</title>`
      );
      fallback = fallback.replace(
        /<link rel="canonical" href=".*?"\s*\/>/,
        `<link rel="canonical" href="https://italostudy.com/blog/${safeSlug}" />`
      );
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      // 503 tells Google to retry soon instead of treating this as a 200 empty page
      res.setHeader('Retry-After', '30');
      return res.status(503).send(fallback);
    } catch {
      return res.status(500).send('Internal Server Error');
    }
  }
}
