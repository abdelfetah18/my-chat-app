import useExplorePeople from "../hooks/useExplorePeople";
import People from "./People";

export default function ExplorePeople() {
    const { peopleMayKnow, inviteFriend } = useExplorePeople();

    if (peopleMayKnow.length == 0)
        return <></>

    return (
        <div className="w-full grid grid-cols-5 gap-6">
            {
                peopleMayKnow.map((user: User, index: number) => <People key={index} user={user} inviteFriend={inviteFriend} />)
            }
        </div>
    )
}

