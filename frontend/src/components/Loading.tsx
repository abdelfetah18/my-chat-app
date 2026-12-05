interface LoadingProps {
    message?: string;
}

export default function Loading({ message }: LoadingProps) {
    if (message) {
        return (
            <main className="loading-screen fixed inset-0 z-50 flex min-h-screen w-full items-center justify-center px-6" role="status" aria-live="polite" aria-label={message}>
                <div className="flex flex-col items-center text-center">
                    <div className="relative mb-7 flex h-20 w-20 items-center justify-center rounded-[1.75rem] bg-primaryColor text-white shadow-xl shadow-primaryColor/25">
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-9 w-9">
                            <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H7l-3 2v-5.2A7.5 7.5 0 1 1 20 11.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M8 11.5h.01M12 11.5h.01M16 11.5h.01" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                        </svg>
                        <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-[3px] border-white bg-emerald-400" />
                    </div>
                    <div className="mb-5 flex items-center gap-2 rounded-2xl rounded-bl-md border border-slate-200 bg-white px-5 py-4 shadow-lg shadow-slate-200/60 loading-bubble">
                        {[0, 1, 2].map((dot) => (
                            <span key={dot} className="h-2.5 w-2.5 animate-bounce rounded-full bg-primaryColor" style={{ animationDelay: `${dot * 140}ms` }} />
                        ))}
                    </div>
                    <p className="text-base font-semibold text-slate-700 loading-message whitespace-pre">{message}</p>
                    <p className="mt-2 text-sm text-slate-400">Just a moment</p>
                </div>
            </main>
        );
    }

    return (
        <div className="fixed top-0 left-0 z-50 flex h-screen w-screen flex-col items-center justify-center gap-3 bg-[#00000099]">
            <div role="status" aria-live="polite" className="flex flex-col items-center gap-3">
                <svg aria-hidden="true" className="mr-2 w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"></path>
                    <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"></path>
                </svg>
                <span className="sr-only">Loading...</span>
            </div>
        </div>
    )
}
