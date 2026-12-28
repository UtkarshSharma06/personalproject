import { useEffect, useState, type FormEvent } from 'react';
import { supabase } from '@/integrations/supabase/client';
import Layout from '@/components/Layout';
import SEO from '@/components/SEO';
import { useToast } from '@/hooks/use-toast';
import { LocalizedLink as Link } from '@/components/LocalizedLink';
import { A } from '@/components/apple/ui';
import { blogPage, byMonth, cleanTitle } from '@/data/blog-page';
import '@/components/apple/apple.css';
import '@/components/blog/blog.css';

interface BlogPost {
    id: string;
    title: string;
    slug: string;
    excerpt: string | null;
    featured_image: string | null;
    alt_text: string | null;
    created_at: string;
    blog_categories?: { name: string; slug: string } | null;
}

const CARDS = 9;
const ARCHIVE = 24;
const PAGE = 15;

const nb = (text: string) => text.replace(/CEnT-S/g, 'CEnT‑S');
const day = (post: BlogPost, options: Intl.DateTimeFormatOptions) =>
    new Date(post.created_at).toLocaleDateString('en-GB', { timeZone: 'UTC', ...options });

function Cover({ post, width, eager }: { post: BlogPost; width: number; eager?: boolean }) {
    if (!post.featured_image) return <div className="bl-blank" />;
    const at = (w: number) => post.featured_image!.replace(/(res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?=v\d)/, `$1f_auto,q_auto,w_${w}/`);
    return (
        <img src={at(width)} srcSet={`${at(width)} ${width}w, ${at(width * 2)} ${width * 2}w`} sizes={`(max-width: 767px) 100vw, ${width}px`}
            width={1600} height={900} alt={post.alt_text || cleanTitle(post.title)} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    );
}

function Meta({ post }: { post: BlogPost }) {
    return (
        <div className="bl-meta">
            {post.blog_categories && <b>{post.blog_categories.name}</b>}
            <time dateTime={post.created_at.slice(0, 10)}>{day(post, { day: 'numeric', month: 'long', year: 'numeric' })}</time>
        </div>
    );
}

function Card({ post }: { post: BlogPost }) {
    return (
        <article>
            <Link to={`/blog/${post.slug}`}>
                <Cover post={post} width={480} />
                <h2>{nb(cleanTitle(post.title))}</h2>
            </Link>
            <Meta post={post} />
        </article>
    );
}

export default function Blog() {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState('all');
    const [shown, setShown] = useState(PAGE);
    const [showAll, setShowAll] = useState(false);
    const [email, setEmail] = useState('');
    const [isSubscribing, setIsSubscribing] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        supabase
            .from('blog_posts')
            .select('id, title, slug, excerpt, featured_image, alt_text, created_at, blog_categories (name, slug)')
            .order('created_at', { ascending: false })
            .then(({ data, error }) => {
                if (error) console.error('Error fetching blog posts:', error);
                if (data) setPosts(data as unknown as BlogPost[]);
                setIsLoading(false);
            });
    }, []);

    useEffect(() => setShown(PAGE), [query, category]);

    const categories = [...new Map(posts.flatMap(p => (p.blog_categories ? [[p.blog_categories.slug, p.blog_categories.name] as const] : [])))]
        .sort((a, b) => a[1].localeCompare(b[1]));
    const words = query.trim().toLowerCase();
    const filtering = words !== '' || category !== 'all';
    const found = posts.filter(post =>
        (category === 'all' || post.blog_categories?.slug === category) &&
        `${post.title} ${post.excerpt || ''}`.toLowerCase().includes(words));
    const [lead, ...rest] = posts;
    const older = rest.slice(CARDS);

    const subscribe = async (e: FormEvent) => {
        e.preventDefault();
        setIsSubscribing(true);
        const { error } = await supabase
            .from('marketing_leads' as any)
            .insert({ email, source: 'blog_newsletter', meta_data: { page: 'blog_index' } });
        setIsSubscribing(false);
        if (error) {
            console.error('Newsletter error:', error);
            toast({ title: 'That didn’t work', description: 'We couldn’t sign you up. Please try again.', variant: 'destructive' });
            return;
        }
        toast({ title: 'You’re on the list', description: 'We’ll write when a date or a rule changes.' });
        setEmail('');
    };

    return (
        <Layout>
            <SEO
                title={blogPage.title}
                description={blogPage.description}
                canonicalUrl="https://italostudy.com/blog"
                breadcrumbs={[{ name: 'Home', url: 'https://italostudy.com/' }, { name: 'Blog', url: 'https://italostudy.com/blog' }]}
            />
            <div className="ap bl bg-white">
                <div className="ap-w">
                    <header className="bl-top">
                        <div>
                            <h1>{nb(blogPage.h1[0])} <span className="ap-g">{blogPage.h1[1]}</span></h1>
                            <p className="ap-lead">{blogPage.lead}</p>
                        </div>
                        <label className="bl-find">
                            <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6.5" /><path d="m13.5 13.5 5 5" /></svg>
                            <input type="search" value={query} onChange={e => setQuery(e.target.value)} aria-label="Search the blog" placeholder={posts.length ? `Search ${posts.length} articles` : 'Search articles'} />
                        </label>
                    </header>

                    <div className="bl-tabs" role="group" aria-label="Categories">
                        {[['all', 'All posts'] as const, ...categories].map(([slug, name]) => (
                            <button key={slug} type="button" aria-pressed={category === slug} onClick={() => setCategory(slug)}>{name}</button>
                        ))}
                        <a href="/resources">Free resources</a>
                    </div>

                    {filtering ? (
                        <>
                            <p className="bl-found" role="status">
                                {found.length === 0 ? 'No articles match. ' : `${found.length} ${found.length === 1 ? 'article' : 'articles'}. `}
                                <button type="button" onClick={() => { setQuery(''); setCategory('all'); }}>Show all posts</button>
                            </p>
                            <div className="bl-cards">{found.slice(0, shown).map(post => <Card key={post.id} post={post} />)}</div>
                            {found.length > shown && <button type="button" className="bl-ghost" onClick={() => setShown(shown + PAGE)}>Show more articles</button>}
                        </>
                    ) : isLoading ? (
                        <>
                            <div className="bl-lead" aria-hidden="true"><div style={{ aspectRatio: '16 / 9' }} /><div /></div>
                            <div className="bl-cards" aria-hidden="true">{Array.from({ length: 6 }, (_, i) => <div key={i} style={{ height: 330 }}><div className="bl-blank" /></div>)}</div>
                        </>
                    ) : lead && (
                        <>
                            <article>
                                <Link to={`/blog/${lead.slug}`} className="bl-lead">
                                    <Cover post={lead} width={760} eager />
                                    <div>
                                        <h2>{nb(cleanTitle(lead.title))}</h2>
                                        <p>{lead.excerpt}</p>
                                        <Meta post={lead} />
                                    </div>
                                </Link>
                            </article>
                            <div className="bl-cards">{rest.slice(0, CARDS).map(post => <Card key={post.id} post={post} />)}</div>
                        </>
                    )}
                </div>

                <section className="bl-which">
                    <div className="ap-w">
                        <h2 className="ap-h2s">{blogPage.which.heading}</h2>
                        <div className="bl-two">
                            {blogPage.which.exams.map(exam => (
                                <div key={exam.name}>
                                    <h3>{nb(exam.name)}</h3>
                                    <p>{exam.text}</p>
                                    <ul>{exam.links.map(([label, to, note]) => <li key={to}><A to={to}>{nb(label)}<span>{note}</span></A></li>)}</ul>
                                </div>
                            ))}
                        </div>
                        <p className="bl-more">
                            {blogPage.which.more.text}
                            {blogPage.which.more.links.map(([label, to]) => <A key={to} to={to}>{label}</A>)}
                        </p>
                    </div>
                </section>

                {!filtering && older.length > 0 && (
                    <section className="ap-w bl-arch">
                        <h2 className="ap-h2s">{blogPage.archive}</h2>
                        {byMonth(showAll ? older : older.slice(0, ARCHIVE)).map(([month, list]: [string, BlogPost[]]) => (
                            <div className="bl-month" key={month}>
                                <h3>{month}</h3>
                                <ul>
                                    {list.map(post => (
                                        <li key={post.id}>
                                            <Link to={`/blog/${post.slug}`}>
                                                <b>{nb(cleanTitle(post.title))}</b>
                                                <span>{post.blog_categories?.name}</span>
                                                <span>{day(post, { day: 'numeric', month: 'short' })}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                        {!showAll && older.length > ARCHIVE && <button type="button" className="bl-ghost" onClick={() => setShowAll(true)}>Show all {posts.length} articles</button>}
                    </section>
                )}

                <section className="bl-news">
                    <div className="ap-w">
                        <div>
                            <h2 className="ap-h2s">{blogPage.news.heading}</h2>
                            <p className="ap-lead">{blogPage.news.text}</p>
                        </div>
                        <form onSubmit={subscribe}>
                            <input type="email" required value={email} onChange={e => setEmail(e.target.value)} disabled={isSubscribing} placeholder="Your email" aria-label="Your email" autoComplete="email" />
                            <button type="submit" className="ap-btn" disabled={isSubscribing}>{isSubscribing ? 'Signing up…' : 'Sign up'}</button>
                        </form>
                    </div>
                </section>
            </div>
        </Layout>
    );
}
