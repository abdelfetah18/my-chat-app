import useExplorePeople from "../hooks/useExplorePeople";
import People from "./People";
import { Icon } from "@iconify/react";

export default function ExplorePeople() {
    const { peopleMayKnow, inviteFriend } = useExplorePeople();

    if (peopleMayKnow.length == 0)
        return (
            <div className="flex min-h-56 flex-col items-center justify-center px-4 py-10 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-xl text-primaryColor"><Icon icon="lucide:user-round-search" /></span>
                <h3 className="mt-4 text-sm font-semibold text-slate-800">No suggestions right now</h3>
                <p className="mt-1 max-w-xs text-sm text-slate-500">Check back later to discover more people.</p>
            </div>
        );

    return (
        <div className="w-full grid grid-cols-1 gap-4 sm:grid-cols-2">
            {
                peopleMayKnow.map((user: User) => <People key={user._id} user={user} inviteFriend={inviteFriend} />)
            }
        </div>
    )
}

