import EditRoom from "./EditRoom";
import { Icon } from "@iconify/react";
import * as RoomsRest from "../rest_api/RoomsRest";
import { useCallback, useContext, useEffect, useState } from "react";
import ToastContext from "../contexts/ToastContext";

interface RoomSettingsProps {
    roomId: string;
}

export default function RoomSettings({ roomId }: RoomSettingsProps) {
    const toastManager = useContext(ToastContext);
    const [section, setSection] = useState<'information' | 'invites'>('information');
    const [invites, setInvites] = useState<RoomsRest.RoomInvite[]>([]);
    const [isLoadingInvites, setIsLoadingInvites] = useState(false);
    const [isCreatingInvite, setIsCreatingInvite] = useState(false);
    const [inviteError, setInviteError] = useState('');

    const loadInvites = useCallback(async () => {
        setIsLoadingInvites(true);
        setInviteError('');
        try {
            setInvites(await RoomsRest.getRoomInvites(roomId));
        } catch {
            setInviteError('Could not load invite links.');
        } finally {
            setIsLoadingInvites(false);
        }
    }, [roomId]);

    useEffect(() => {
        if (section === 'invites') void loadInvites();
    }, [section, loadInvites]);

    async function revokeInvite(inviteId: string): Promise<void> {
        try {
            await RoomsRest.revokeRoomInvite(roomId, inviteId);
            setInvites(current => current.filter(invite => invite._id !== inviteId));
            toastManager.alertSuccess('Invite link revoked.');
        } catch {
            toastManager.alertError('Could not revoke invite link.');
        }
    }

    async function createInvite(): Promise<void> {
        setIsCreatingInvite(true);
        try {
            await RoomsRest.createRoomInvite(roomId);
            await loadInvites();
            toastManager.alertSuccess('Invite link created.');
        } catch {
            toastManager.alertError('Could not create invite link.');
        } finally {
            setIsCreatingInvite(false);
        }
    }

    async function copyInvite(token: string): Promise<void> {
        try {
            await navigator.clipboard.writeText(`${window.location.origin}/invite/${token}`);
            toastManager.alertSuccess('Invite link copied.');
        } catch {
            toastManager.alertError('Could not copy the invite link.');
        }
    }

    async function deleteRoomHandler(): Promise<void> {
        if (!window.confirm('Delete this room and its messages? This cannot be undone.')) return;
        try {
            await RoomsRest.deleteRoom(roomId);
            window.location.href = "/";
        } catch (error) {
            alert(error);
        }
    }

    return (
        <div className="flex h-full min-h-0 w-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white sm:flex-row">
            <aside className="flex shrink-0 flex-col gap-1 border-b border-slate-200 bg-slate-50 p-3 sm:w-56 sm:border-b-0 sm:border-r">
                <div className="mb-2 hidden px-3 py-2 sm:block">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Room settings</div>
                </div>
                <button onClick={() => setSection('information')} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${section === 'information' ? 'bg-white text-violet-700 shadow-sm ring-1 ring-slate-200' : 'text-slate-600 hover:bg-white hover:text-slate-900'}`}>
                    <Icon icon="lucide:sliders-horizontal" className="text-lg" /><span>Room details</span>
                </button>
                <button onClick={() => setSection('invites')} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${section === 'invites' ? 'bg-white text-violet-700 shadow-sm ring-1 ring-slate-200' : 'text-slate-600 hover:bg-white hover:text-slate-900'}`}>
                    <Icon icon="lucide:link-2" className="text-lg" /><span>Invite links</span>
                </button>
                <div className="mt-auto border-t border-slate-200 pt-3">
                    <button onClick={deleteRoomHandler} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-red-600 transition hover:bg-red-50">
                        <Icon icon="lucide:trash-2" className="text-lg" /><span>Delete room</span>
                    </button>
                </div>
            </aside>
            <section className="min-h-0 min-w-0 flex-1 overflow-y-auto p-4 sm:p-6">
                {section === 'information' ? <div className="mx-auto w-full max-w-3xl">
                    <div className="mb-5">
                        <h2 className="text-lg font-semibold text-slate-900">Room details</h2>
                        <p className="mt-1 text-sm text-slate-500">Edit the room’s name, description, appearance, and visibility.</p>
                    </div>
                    <EditRoom roomId={roomId} />
                </div> : (
                    <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                                <h2 className="text-lg font-semibold text-slate-900">Invite links</h2>
                                <p className="mt-1 text-sm text-slate-500">Links remain separate and expire seven days after creation.</p>
                            </div>
                            <button onClick={() => void createInvite()} disabled={isCreatingInvite} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:opacity-60"><Icon icon="lucide:plus" />{isCreatingInvite ? 'Creating…' : 'Create invite link'}</button>
                        </div>
                        {isLoadingInvites && <div className="rounded-xl bg-slate-50 p-5 text-sm text-slate-500">Loading invite links…</div>}
                        {inviteError && <div className="flex items-center justify-between gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700">{inviteError}<button onClick={() => void loadInvites()} className="font-semibold underline">Retry</button></div>}
                        {!isLoadingInvites && !inviteError && invites.length === 0 && <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-6 py-12 text-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-xl text-violet-500 shadow-sm"><Icon icon="lucide:link-2" /></div>
                            <div className="mt-3 text-sm font-semibold text-slate-800">No invite links yet</div>
                            <div className="mt-1 text-sm text-slate-500">Create a link and share it with people you want to invite.</div>
                        </div>}
                        <div className="flex flex-col gap-3">
                            {invites.map(invite => {
                                const expired = new Date(invite.expires_at).getTime() <= Date.now();
                                return <div key={invite._id} className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                                    <div className="min-w-0">
                                        <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                                            <span className={`h-2 w-2 rounded-full ${expired ? 'bg-slate-400' : 'bg-emerald-500'}`} />
                                            {expired ? 'Expired' : 'Active'}
                                        </div>
                                        <div className="mt-1 text-sm text-slate-500">Expires {new Date(invite.expires_at).toLocaleString()}</div>
                                        <div className="mt-2 truncate rounded-lg bg-slate-50 px-3 py-2 font-mono text-xs text-slate-500">{window.location.origin}/invite/{invite.token}</div>
                                    </div>
                                    <div className="flex shrink-0 items-center gap-2 self-end sm:self-auto">
                                        {!expired && <button onClick={() => void copyInvite(invite.token)} className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200"><Icon icon="lucide:copy" />Copy</button>}
                                        <button onClick={() => void revokeInvite(invite._id)} className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"><Icon icon="lucide:trash-2" />Revoke</button>
                                    </div>
                                </div>;
                            })}
                        </div>
                    </div>
                )}
            </section>
        </div>
    );
}
