import { useState } from 'react';
import { Loader2, Check } from 'lucide-react';
import PWNavbar from '@/components/home/PWNavbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';

const TOPICS = [
    'Global Plus & Billing',
    'Exams & Admissions',
    'Video Courses',
    'Store Books & Orders',
    'Technical Support',
    'Institutional / Press',
];

export default function Contact() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [topic, setTopic] = useState<string>(TOPICS[0]);
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText('info@italostudy.com');
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            // mailto link remains available
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrorMessage(null);

        const formData = new FormData(e.currentTarget);
        formData.append('access_key', '233e892d-050a-4d81-86cd-c72cd92934d5');
        formData.append('subject', `[ItaloStudy] ${topic}`);

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData,
            });
            const data = await response.json();

            if (data.success) {
                setIsSubmitting(false);
                setIsSubmitted(true);
            } else {
                setIsSubmitting(false);
                setErrorMessage('Unable to send message right now. Please email info@italostudy.com.');
            }
        } catch {
            setIsSubmitting(false);
            setErrorMessage('Network error while sending. Please email info@italostudy.com.');
        }
    };

    return (
        <div className="min-h-screen bg-white text-[#1D1D1F] flex flex-col font-sans antialiased">
            <SEO
                title="Contact Us | ItaloStudy"
                description="Contact the ItaloStudy support and admissions team for IMAT, CEnT-S, TOLC, courses, Store books, and Global Plus inquiries."
            />

            <PWNavbar />

            <main className="flex-1 pt-28 pb-24 lg:pt-36 lg:pb-32">
                <div className="max-w-[980px] mx-auto px-5 sm:px-8">
                    {/* Header */}
                    <header className="pb-12 border-b border-[#D2D2D7]/70">
                        <h1 className="text-[40px] sm:text-[52px] font-semibold text-[#1D1D1F] tracking-[-0.03em] leading-[1.08]">
                            Contact ItaloStudy
                        </h1>
                        <p className="mt-4 text-[19px] sm:text-[21px] text-[#6E6E73] font-normal leading-[1.4] max-w-2xl">
                            Questions about exam preparation, courses, or your account? Get in touch with our team directly.
                        </p>
                    </header>

                    {/* Content Split */}
                    <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                        {/* Left Column: Clean Editorial Directory (No card boxes, no icons) */}
                        <div className="lg:col-span-5 space-y-8">
                            <div>
                                <h2 className="text-[17px] font-semibold text-[#1D1D1F] tracking-tight">
                                    Email Support
                                </h2>
                                <p className="mt-1.5 text-[14px] text-[#6E6E73] leading-relaxed">
                                    For billing, invoices, Global Plus, and general help. Replies within 24 hours, Monday to Saturday.
                                </p>
                                <div className="mt-2.5 flex items-center gap-4 text-[15px]">
                                    <a
                                        href="mailto:info@italostudy.com"
                                        className="text-[#0066CC] hover:underline font-medium"
                                    >
                                        info@italostudy.com
                                    </a>
                                    <button
                                        type="button"
                                        onClick={handleCopyEmail}
                                        className="text-[13px] text-[#6E6E73] hover:text-[#1D1D1F] transition-colors cursor-pointer"
                                    >
                                        {copied ? 'Copied' : 'Copy'}
                                    </button>
                                </div>
                            </div>

                            <div className="pt-7 border-t border-[#D2D2D7]/70">
                                <h2 className="text-[17px] font-semibold text-[#1D1D1F] tracking-tight">
                                    Student Community
                                </h2>
                                <p className="mt-1.5 text-[14px] text-[#6E6E73] leading-relaxed">
                                    Join fellow IMAT, CEnT-S, and TOLC applicants for live exam updates and discussions.
                                </p>
                                <div className="mt-2.5">
                                    <a
                                        href="https://chat.whatsapp.com/JZxQCS4A4ZO8k7bOEMYtTz"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-[15px] text-[#0066CC] hover:underline font-medium"
                                    >
                                        Join WhatsApp Community ›
                                    </a>
                                </div>
                            </div>

                            <div className="pt-7 border-t border-[#D2D2D7]/70">
                                <h2 className="text-[17px] font-semibold text-[#1D1D1F] tracking-tight">
                                    Helpful Links
                                </h2>
                                <ul className="mt-2.5 space-y-2 text-[14px]">
                                    <li>
                                        <a href="/pricing" className="text-[#0066CC] hover:underline">
                                            Compare Global &amp; Global Plus plans ›
                                        </a>
                                    </li>
                                    <li>
                                        <a href="https://store.italostudy.com/orders" className="text-[#0066CC] hover:underline">
                                            Access Store orders &amp; invoices ›
                                        </a>
                                    </li>
                                    <li>
                                        <a href="/refund" className="text-[#0066CC] hover:underline">
                                            Refund &amp; cancellation policy ›
                                        </a>
                                    </li>
                                </ul>
                            </div>

                            <div className="pt-7 border-t border-[#D2D2D7]/70">
                                <h2 className="text-[13px] font-semibold text-[#1D1D1F]">
                                    ITALOSTUDY PRIVATE LIMITED
                                </h2>
                                <p className="mt-1 text-[13px] text-[#6E6E73] leading-relaxed">
                                    Registered educational technology company operating ItaloStudy, app.italostudy.com, and store.italostudy.com.
                                </p>
                            </div>
                        </div>

                        {/* Right Column: Clean Apple-style Form Surface */}
                        <div className="lg:col-span-7">
                            <div className="bg-[#F5F5F7] rounded-[18px] p-6 sm:p-9">
                                {isSubmitted ? (
                                    <div className="py-12 text-center">
                                        <div className="w-11 h-11 rounded-full bg-[#0071E3] text-white flex items-center justify-center mx-auto mb-5">
                                            <Check className="w-5 h-5" strokeWidth={2.4} />
                                        </div>
                                        <h2 className="text-[24px] font-semibold text-[#1D1D1F] tracking-tight">
                                            We received your message.
                                        </h2>
                                        <p className="mt-2 text-[15px] text-[#6E6E73] max-w-sm mx-auto leading-relaxed">
                                            Our team will reply to your email within 24 hours.
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() => setIsSubmitted(false)}
                                            className="mt-7 text-[15px] font-medium text-[#0066CC] hover:underline cursor-pointer"
                                        >
                                            Send another message
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <h2 className="text-[21px] font-semibold text-[#1D1D1F] tracking-tight mb-2">
                                            Send us a message
                                        </h2>

                                        <div>
                                            <label htmlFor="topic" className="block text-[12px] font-medium text-[#6E6E73] mb-1.5">
                                                Topic
                                            </label>
                                            <select
                                                id="topic"
                                                name="topic"
                                                value={topic}
                                                onChange={(e) => setTopic(e.target.value)}
                                                className="w-full h-12 px-4 rounded-[12px] bg-white border border-[#D2D2D7] text-[15px] text-[#1D1D1F] focus:outline-none focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/20 transition-colors"
                                            >
                                                {TOPICS.map((item) => (
                                                    <option key={item} value={item}>
                                                        {item}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <div>
                                                <label htmlFor="name" className="block text-[12px] font-medium text-[#6E6E73] mb-1.5">
                                                    Name
                                                </label>
                                                <input
                                                    type="text"
                                                    id="name"
                                                    name="name"
                                                    required
                                                    placeholder="Full name"
                                                    className="w-full h-12 px-4 rounded-[12px] bg-white border border-[#D2D2D7] text-[15px] text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/20 transition-colors"
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="email" className="block text-[12px] font-medium text-[#6E6E73] mb-1.5">
                                                    Email
                                                </label>
                                                <input
                                                    type="email"
                                                    id="email"
                                                    name="email"
                                                    required
                                                    placeholder="name@example.com"
                                                    className="w-full h-12 px-4 rounded-[12px] bg-white border border-[#D2D2D7] text-[15px] text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/20 transition-colors"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label htmlFor="message" className="block text-[12px] font-medium text-[#6E6E73] mb-1.5">
                                                How can we help?
                                            </label>
                                            <textarea
                                                id="message"
                                                name="message"
                                                rows={5}
                                                required
                                                placeholder="Include your account email, exam, or order reference if relevant."
                                                className="w-full p-4 rounded-[12px] bg-white border border-[#D2D2D7] text-[15px] text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/20 transition-colors resize-none"
                                            />
                                        </div>

                                        {errorMessage && (
                                            <p className="text-[13px] text-[#C93400] font-medium">
                                                {errorMessage}
                                            </p>
                                        )}

                                        <div className="pt-2">
                                            <button
                                                type="submit"
                                                disabled={isSubmitting}
                                                className="h-11 px-6 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[15px] font-medium inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
                                            >
                                                {isSubmitting ? (
                                                    <>
                                                        <Loader2 className="w-4 h-4 animate-spin" />
                                                        <span>Sending…</span>
                                                    </>
                                                ) : (
                                                    <span>Submit</span>
                                                )}
                                            </button>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
