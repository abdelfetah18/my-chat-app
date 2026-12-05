import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import * as RoomsRest from '../rest_api/RoomsRest';

export default function InviteRoomPage() {
    const { invite_token } = useParams();
    const navigate = useNavigate();
    const [message, setMessage] = useState('Joining room…');

    useEffect(() => {
        if (!invite_token) return;
        RoomsRest.joinRoomByInvite(invite_token)
            .then(room => navigate(`/rooms/${room._id}`, { replace: true }))
            .catch(() => setMessage('This invite link is invalid or has been revoked.'));
    }, [invite_token, navigate]);

    return <div className="m-auto rounded-xl bg-white p-8 text-center">{message}</div>;
}
