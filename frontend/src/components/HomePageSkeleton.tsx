export default function HomePageSkeleton() {
    return (
        <div className='w-full h-full flex flex-col items-center overflow-auto p-4'>
            <div className="w-full flex flex-col items-center grow overflow-auto">
                <div className="bg-gray-50 rounded-3xl w-full h-full flex flex-col items-center">
                    <div className="relative w-full rounded-t-3xl bg-gray-200">
                        <div className="relative w-full aspect-4/1 object-cover rounded-t-3xl from-zinc-900 to-zinc-400 bg-linear-to-t animate-pulse">
                            <div className="absolute right-2 bottom-2 w-fit justify-center flex items-center px-8 py-2 rounded-lg font-medium bg-gray-200 text-gray-600 hover:bg-primaryColor hover:text-white cursor-pointer duration-300 z-50">
                                <span className="w-6 h-6 bg-gray-300 rounded"></span>
                                <span className="w-40 h-6 bg-gray-300 rounded ml-2"></span>
                            </div>
                        </div>
                    </div>
                    <div className="-mt-28 z-1 w-full flex flex-col items-center">
                        <div className="relative h-40 w-40 rounded-full bg-gray-100 border-gray-50 border-4">
                            <img alt="profile_image" className="object-cover w-full h-full rounded-full" src={'/profile.png'} />
                        </div>
                        <div className="text-xl text-zinc-300 font-semibold my-2 bg-zinc-300 rounded animate-pulse">{"user.username"}</div>
                        <div className="text-sm text-zinc-300 bg-zinc-300 rounded animate-pulse">{"user.bio"}</div>
                    </div>
                    <div className="w-full flex flex-row gap-2 items-center justify-center my-4">
                        <div className="w-fit justify-center flex items-center px-8 py-2 rounded-lg font-medium bg-gray-200 text-gray-600 hover:bg-primaryColor hover:text-white cursor-pointer duration-300 animate-pulse">
                            <span className="w-6 h-6 bg-gray-300 rounded"></span>
                            <span className="w-16 h-6 bg-gray-300 rounded ml-2"></span>
                        </div>
                        <div className="w-fit justify-center flex items-center px-8 py-2 rounded-lg font-medium bg-gray-200 text-gray-600 hover:bg-primaryColor hover:text-white cursor-pointer duration-300 animate-pulse">
                            <span className="w-6 h-6 bg-gray-300 rounded"></span>
                            <span className="w-20 h-6 bg-gray-300 rounded ml-2"></span>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )

}