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
        try {
            await RoomsRest.deleteRoom(roomId);
            window.location.href = "/";
        } catch (error) {
            alert(error);
        }
    }

    return (
        <div className="w-full flex flex-row gap-2 overflow-auto">
            <div className="w-96 px-2 flex flex-col border-r border-zinc-200">
                <button onClick={() => setSection('information')} className={`text-left rounded-lg p-2 text-base font-semibold ${section === 'information' ? 'bg-zinc-100' : 'hover:bg-zinc-100'}`}>Room Information</button>
                <button onClick={() => setSection('invites')} className={`text-left rounded-lg p-2 text-base font-semibold flex items-center gap-2 ${section === 'invites' ? 'bg-zinc-100' : 'hover:bg-zinc-100'}`}><Icon icon="lucide:link-2" />Invite Links</button>
                <div className="w-full h-px bg-zinc-200 my-2"></div>
                <div onClick={deleteRoomHandler} className="hover:bg-zinc-100 cursor-pointer rounded-lg p-2 text-red-500 text-base font-semibold flex flex-row items-center gap-2">
                    <Icon icon={'lucide:trash-2'} />
                    <div>Delete Room</div>
                </div>
            </div>
            <div className="grow flex flex-col px-2 overflow-auto">
                {section === 'information' ? <EditRoom roomId={roomId} /> : (
                    <div className="flex flex-col gap-4 p-3">
                        <div>
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <div className="text-lg font-semibold">Invite links</div>
                                    <div className="text-sm text-zinc-500">Manage links created for this room. Each link expires seven days after it was created.</div>
                                </div>
                                <button onClick={() => void createInvite()} disabled={isCreatingInvite} className="shrink-0 rounded-full bg-primaryColor px-4 py-2 text-sm text-white disabled:opacity-60"><Icon icon="lucide:plus" className="mr-1 inline" />{isCreatingInvite ? 'Creating…' : 'Create link'}</button>
                            </div>
                        </div>
                        {isLoadingInvites && <div className="text-sm text-zinc-500">Loading invite links…</div>}
                        {inviteError && <div className="flex items-center gap-3 text-sm text-red-600">{inviteError}<button onClick={() => void loadInvites()} className="underline">Retry</button></div>}
                        {!isLoadingInvites && !inviteError && invites.length === 0 && <div className="rounded-xl bg-zinc-50 p-5 text-sm text-zinc-500">No invite links yet. Use Invite people on the room page to create one.</div>}
                        <div className="flex flex-col gap-3">
                            {invites.map(invite => {
                                const expired = new Date(invite.expires_at).getTime() <= Date.now();
                                return <div key={invite._id} className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 p-4">
                                    <div className="min-w-0">
                                        <div className="flex items-center gap-2 text-sm font-medium">
                                            <span className={`h-2 w-2 rounded-full ${expired ? 'bg-zinc-400' : 'bg-green-500'}`} />
                                            {expired ? 'Expired' : 'Active'} invite
                                        </div>
                                        <div className="mt-1 text-xs text-zinc-500">Expires {new Date(invite.expires_at).toLocaleString()}</div>
                                    </div>
                                    <div className="flex shrink-0 items-center gap-2">
                                        {!expired && <button onClick={() => void copyInvite(invite.token)} aria-label="Copy invite link" title="Copy link" className="rounded-lg bg-zinc-100 p-2 hover:bg-zinc-200"><Icon icon="lucide:copy" /></button>}
                                        <button onClick={() => void revokeInvite(invite._id)} aria-label="Revoke invite link" title="Revoke link" className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"><Icon icon="lucide:trash-2" /></button>
                                    </div>
                                </div>;
                            })}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
