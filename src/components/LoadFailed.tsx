/** Shown when a page's data did not load, in place of sending the visitor to another page. */
export default function LoadFailed({ what, retry, back, backLabel }: { what: string; retry: () => void; back: string; backLabel: string }) {
    return (
        <div className="min-h-[70vh] container mx-auto px-4 pt-[160px] pb-20 text-center">
            <h1 className="text-2xl font-bold text-slate-900">This {what} didn't load</h1>
            <p className="mt-3 text-slate-600">Check your internet connection and try again.</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <button type="button" onClick={retry} className="rounded-full bg-slate-900 px-6 py-3 font-semibold text-white hover:bg-slate-700">Try again</button>
                <a href={back} className="font-semibold text-indigo-600 hover:text-indigo-800">{backLabel}</a>
            </div>
        </div>
    );
}
