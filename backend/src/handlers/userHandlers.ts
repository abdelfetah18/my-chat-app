import { type Response, type Request } from "express";
import { chatMembersRepository, chatsRepository, friendsRepository, roomsRepository, usersRepository } from "../repository.js";
import { updateUserFormSchema } from "../zod-schemas/update-user-form.js";
import z from "zod";

export const acceptFriendRequestHandler = async (req: Request, res: Response): Promise<void> => {
    // let userSession: UserSession = req.userSession;
    let { friend_id } = req.body;

    let friend_request = await friendsRepository.acceptFriend(friend_id);
    const inviterId = (friend_request.inviter as RefDocument)._ref;
    const userId = (friend_request.user as RefDocument)._ref;
    let chat = await chatsRepository.getDirectChat(inviterId, userId);
    if (!chat) chat = await chatsRepository.createChat();
    let chat_member_1 = await chatMembersRepository.addChatMember(chat._id!, inviterId);
    let chat_member_2 = await chatMembersRepository.addChatMember(chat._id!, userId);

    res.status(200).json({ status: 'success', message: 'user accepted successfuly!', data: { friend_request, chat, chat_member_1, chat_member_2 } });
}

export const getUserChatsHandler = async (req: Request, res: Response): Promise<void> => {
    let userSession: UserSession = req.userSession!;
    let chats = await chatsRepository.getRecentChats(userSession.user._id);

    res.status(200).json({
        status: 'success',
        data: chats
    });
}

export const getFriendRequestsHandler = async (req: Request, res: Response): Promise<void> => {
    let user_info = req.userSession!;

    let friendRequests = await friendsRepository.getFriendRequests(user_info.user._id);

    res.status(200).json({
        status: 'success',
        data: friendRequests
    });
}

export const getFriendsHandler = async (req: Request, res: Response): Promise<void> => {
    let user_info = req.userSession!;

    let friendRequests = await friendsRepository.getFriends(user_info.user._id);

    res.status(200).json({
        status: 'success',
        data: friendRequests
    });
}

export const addFriendHandler = async (req: Request, res: Response): Promise<void> => {
    let user_id = req.userSession!.user._id;
    let { friend_id } = req.body;

    let data = await friendsRepository.addFriend(user_id, friend_id);

    res.status(200).json({ status: 'success', message: 'Invite sent', data });
}

export const removeFriendHandler = async (req: Request, res: Response): Promise<void> => {
    const userId = req.userSession!.user._id;
    const { friend_id: otherUserId } = req.body as { friend_id?: string };
    if (!otherUserId || otherUserId === userId) {
        res.status(400).json({ status: 'error', message: 'Invalid friend id' });
        return;
    }
    const removed = await friendsRepository.removeFriend(userId, otherUserId);
    if (!removed) {
        res.status(404).json({ status: 'error', message: 'Friendship not found' });
        return;
    }
    res.status(200).json({ status: 'success', message: 'Friend removed' });
};


export const rejectFriendRequestHandler = async (req: Request, res: Response): Promise<void> => {
    let { friend_id } = req.body;
    let data = await friendsRepository.rejectFriend(friend_id);
    res.status(200).json({ status: 'success', message: 'user rejected successfuly!', data });
}

export const peopleMayKnowHandler = async (req: Request, res: Response): Promise<void> => {
    let userSession = req.userSession!;

    let peopleMayKnow = await friendsRepository.getPeopleMayKnow(userSession.user._id);

    res.status(200).json({
        status: 'success',
        data: peopleMayKnow
    });
}

export const updateUserHandler = async (req: Request, res: Response): Promise<void> => {
    const result = updateUserFormSchema.safeParse(req.body);
    if (!result.success) {
        const errors = z.treeifyError(result.error);

        res.status(400).json({
            message: "Invalid body",
            errors: {
                username: errors.properties?.username?.errors || [],
                bio: errors.properties?.bio?.errors || [],
                profileImage: errors.properties?.profileImageId?.errors || [],
                coverImage: errors.properties?.coverImageId?.errors || [],
            },
        });
        return;
    }

    const userSession = req.userSession!;
    await usersRepository.updateUser(userSession.user._id, result.data);
    const user = await usersRepository.getUser(userSession.user._id);

    res.status(200).json({ status: 'success', message: 'user info updated successfuly!', data: user });
}

export const getCurrentUserHandler = async (req: Request, res: Response): Promise<void> => {
    let user_info = req.userSession!;
    let user = await usersRepository.getUser(user_info.user._id);

    res.status(200).json({
        status: 'success',
        data: user
    });
}

export const getUserProfileHandler = async (req: Request, res: Response): Promise<void> => {
    const viewerId = req.userSession!.user._id;
    const userId = req.params.user_id as string;
    const [user, viewerRooms, userRooms, viewerFriends, userFriends, relationship] = await Promise.all([
        usersRepository.getUser(userId), roomsRepository.getRooms(viewerId), roomsRepository.getRooms(userId),
        friendsRepository.getFriends(viewerId), friendsRepository.getFriends(userId), friendsRepository.getRelationship(viewerId, userId),
    ]);
    if (!user) { res.status(404).json({ status: 'error', message: 'User not found' }); return; }
    const roomIds = new Set(viewerRooms.map(room => room._id));
    const mutualRooms = userRooms.filter(room => roomIds.has(room._id));
    const otherUserId = (friend: Friend, ownerId: string) => {
        const inviter = friend.inviter as User;
        const user = friend.user as User;
        return inviter._id === ownerId ? user._id : inviter._id;
    };
    const viewerFriendIds = new Set(viewerFriends.map(friend => otherUserId(friend, viewerId)));
    const userFriendIds = new Set(userFriends.map(friend => otherUserId(friend, userId)));
    const mutualIds = [...userFriendIds].filter((id): id is string => typeof id === 'string' && id !== viewerId && viewerFriendIds.has(id));
    const friendById = new Map<string, User>();
    [...viewerFriends, ...userFriends].forEach(friend => {
        [friend.inviter, friend.user].forEach(person => {
            if (person && '_id' in person && typeof person._id === 'string') friendById.set(person._id, person as User);
        });
    });
    const mutualFriends = mutualIds.map(id => friendById.get(id)).filter((friend): friend is User => Boolean(friend));
    const relationshipStatus = viewerId === userId
        ? 'self'
        : relationship?.state === 'accept'
            ? 'friend'
            : relationship?.state === 'request'
                ? ((relationship.inviter as User)?._id === viewerId ? 'sent' : 'received')
                : 'none';
    res.status(200).json({ status: 'success', data: { user, mutualRooms, mutualFriends, isFriend: relationshipStatus === 'friend', relationshipStatus, relationshipId: relationship?._id } });
};

export const getUserRoomsHandler = async (req: Request, res: Response): Promise<void> => {
    let userSession = req.userSession!;
    const rooms = await roomsRepository.getRooms(userSession.user._id);
    res.status(200).json({
        status: 'success',
        data: rooms
    });
}
