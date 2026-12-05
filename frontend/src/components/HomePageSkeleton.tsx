export default function HomePageSkeleton() {
    return (
        <main className="h-full w-full overflow-auto p-4 sm:p-6" aria-label="Loading profile">
            <div className="mx-auto w-full max-w-6xl overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
                <div className="h-36 animate-pulse bg-slate-200 sm:h-48 lg:h-56" />
                <div className="px-5 pb-6 sm:px-8">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                        <div className="relative z-10 -mt-12 h-24 w-24 animate-pulse rounded-2xl border-4 border-white bg-slate-200 shadow-md sm:-mt-14 sm:h-28 sm:w-28 sm:rounded-3xl" />
                        <div className="flex-1 space-y-3 sm:pb-2">
                            <div className="h-6 w-40 animate-pulse rounded bg-slate-200" />
                            <div className="h-4 w-3/4 animate-pulse rounded bg-slate-100" />
                        </div>
                        <div className="flex gap-2 sm:pb-1">
                            <div className="h-10 w-24 animate-pulse rounded-xl bg-slate-200" />
                            <div className="h-10 w-32 animate-pulse rounded-xl bg-slate-100" />
                        </div>
                    </div>
                    <div className="mt-7 grid grid-cols-1 gap-3 border-t border-slate-100 pt-5 sm:grid-cols-3">
                        {[0, 1, 2].map(item => <div key={item} className="h-[72px] animate-pulse rounded-2xl border border-slate-100 bg-slate-50" />)}
                    </div>
                </div>
            </div>
        </main>
    );
}
