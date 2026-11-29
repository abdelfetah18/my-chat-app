import { useContext, useEffect, useMemo, useState } from 'react';
import SubmitButton, { type SubmitButtonResult } from "../components/SubmitButton";
import useRoom from '../hooks/useRoom';
import useModal from '../hooks/useModal';
import Modal from './Modal';
import UserSessionContext from '../contexts/UserSessionContext';
import RoomSettings from './RoomSettings';
import { Icon } from '@iconify/react';
import { Link, useParams } from 'react-router';
import * as RoomsRest from '../rest_api/RoomsRest';
import ToastContext from '../contexts/ToastContext';

export default function RoomChatBox() {
    const userSession = useContext(UserSessionContext);
    const toastManager = useContext(ToastContext);
    const settingsModal = useModal();
    const params = useParams();
    const { room, members, resetRoom, leaveRoom } = useRoom(params.room_id as string);
    const [inviteLink, setInviteLink] = useState('');
    const [inviteExpiresAt, setInviteExpiresAt] = useState('');
    const [isCreatingInvite, setIsCreatingInvite] = useState(false);
    const [memberQuery, setMemberQuery] = useState('');
    const chat = room.chat as Chat | undefined;

    useEffect(() => {
        if (!settingsModal.isOpen) resetRoom();
    }, [settingsModal.isOpen]);

    const isAdmin = (room.admin as User)?._id === userSession.user._id || members.some(member =>
        (member.user as User)._id === userSession.user._id && member.role === 'admin'
    );
    const filteredMembers = useMemo(() => {
        const query = memberQuery.trim().toLocaleLowerCase();
        if (!query) return members;
        return members.filter(member => ((member.user as User).username || '').toLocaleLowerCase().includes(query));
    }, [members, memberQuery]);

    async function leave(): Promise<SubmitButtonResult> {
        await leaveRoom();
        setTimeout(() => { window.location.href = "/rooms"; }, 1000);
        return { status: 'success' };
    }

    async function createInvite(): Promise<void> {
        if (!room._id || isCreatingInvite) return;
        setIsCreatingInvite(true);
        try {
            const invite = await RoomsRest.createRoomInvite(room._id);
            setInviteLink(`${window.location.origin}/invite/${invite.token}`);
            setInviteExpiresAt(invite.expires_at);
        } catch {
            toastManager.alertError('Could not create invite link.');
        } finally {
            setIsCreatingInvite(false);
        }
    }

    async function copyInvite(): Promise<void> {
        try {
            await navigator.clipboard.writeText(inviteLink);
            toastManager.alertSuccess('Invite link copied.');
        } catch {
            toastManager.alertError('Could not copy the invite link.');
        }
    }

    if (!room._id) {
        return <main className="min-h-0 min-w-0 flex-1 overflow-hidden rounded-3xl bg-white p-6 shadow-sm">
            <div className="h-56 animate-pulse rounded-2xl bg-slate-100" />
            <div className="mt-6 h-8 w-1/3 animate-pulse rounded bg-slate-100" />
            <div className="mt-3 h-4 w-2/3 animate-pulse rounded bg-slate-100" />
        </main>;
    }

    return (
        <main className="relative flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-y-auto rounded-3xl border border-slate-200/80 bg-white shadow-sm">
            <header className="relative h-44 shrink-0 overflow-hidden bg-gradient-to-br from-violet-300 via-indigo-300 to-blue-300 md:h-56">
                <img alt="" src={room.cover_image?.url || '/cover.png'} className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 to-transparent" />
            </header>

            <section className="relative z-10 px-5 pb-6 md:px-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex min-w-0 items-end gap-4">
                        <div className="relative z-10 -mt-12 h-24 w-24 shrink-0 rounded-3xl border-4 border-white bg-white shadow-md md:-mt-14 md:h-28 md:w-28">
                            <img alt={`${room.name} profile`} src={room.profile_image?.url || '/profile.png'} className="h-full w-full rounded-[20px] object-cover" />
                        </div>
                        <div className="min-w-0 pb-1">
                            <h1 className="truncate text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">{room.name}</h1>
                            <p className="mt-1 line-clamp-2 max-w-2xl text-sm text-slate-500">{room.bio}</p>
                        </div>
                    </div>
                    <div className="flex shrink-0 flex-wrap items-center gap-2 sm:pb-1">
                        {isAdmin ? <>
                            <button onClick={createInvite} disabled={isCreatingInvite} className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-700 disabled:opacity-60">
                                <Icon icon="lucide:user-round-plus" />{isCreatingInvite ? 'Creating…' : 'Invite people'}
                            </button>
                            <button onClick={() => settingsModal.open()} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
                                <Icon icon="lucide:settings-2" />Settings
                            </button>
                        </> : <SubmitButton onClick={leave} text="Leave room" icon="lucide:log-out" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50" />}
                        {chat?._id && <Link to={`/chat/${chat._id}`} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
                            <Icon icon="lucide:messages-square" />Open chat
                        </Link>}
                    </div>
                </div>

                {isAdmin && inviteLink && <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-violet-100 bg-violet-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                        <div className="flex items-center gap-2 text-sm font-semibold text-slate-800"><Icon icon="lucide:circle-check" className="text-violet-600" />Invite link created</div>
                        <div className="mt-1 truncate text-xs text-slate-500">{inviteLink}</div>
                        <div className="mt-1 text-xs text-slate-500">Expires {new Date(inviteExpiresAt).toLocaleString()}</div>
                    </div>
                    <button onClick={copyInvite} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"><Icon icon="lucide:copy" />Copy link</button>
                </div>}
            </section>

            <section className="min-h-0 flex-1 border-t border-slate-100 bg-slate-50/60 px-5 py-5 md:px-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-lg font-semibold text-slate-900">Members <span className="ml-1 text-sm font-medium text-slate-400">{members.length}</span></h2>
                        <p className="mt-0.5 text-sm text-slate-500">People who are part of this room.</p>
                    </div>
                    <label className="flex w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-400 sm:w-64">
                        <Icon icon="lucide:search" />
                        <input value={memberQuery} onChange={event => setMemberQuery(event.target.value)} placeholder="Search members" className="room-search-input min-w-0 flex-1 bg-transparent text-sm text-slate-700 placeholder:text-slate-400 outline-none" />
                    </label>
                </div>

                {filteredMembers.length > 0 ? <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredMembers.map((member, index) => {
                        const user = member.user as User;
                        return <Link key={user._id || index} to={`/user/${user._id}`} className="flex min-w-0 items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 transition hover:border-violet-200 hover:shadow-sm">
                            <img alt="" src={user.profile_image?.url || '/profile.png'} className="h-11 w-11 shrink-0 rounded-full object-cover" />
                            <div className="min-w-0 flex-1">
                                <div className="truncate text-sm font-semibold text-slate-800">{user.username}</div>
                                <div className="mt-0.5 text-xs text-slate-400">{member.role === 'admin' ? 'Admin' : 'Member'}</div>
                            </div>
                            {member.role === 'admin' && <Icon icon="lucide:badge-check" className="shrink-0 text-violet-500" />}
                        </Link>;
                    })}
                </div> : <div className="mt-4 rounded-2xl border border-dashed border-slate-200 bg-white px-4 py-10 text-center text-sm text-slate-400">{members.length ? 'No members match your search.' : 'No members to show.'}</div>}
            </section>

            <Modal animationName="FadeIn" useModal={settingsModal} title="Manage room" description="Update room details and manage invite links.">
                <RoomSettings roomId={room._id} />
            </Modal>
        </main>
    );
}
