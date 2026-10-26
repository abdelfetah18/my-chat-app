import { type Response, type Request } from "express";
import { chatMembersRepository, chatsRepository, friendsRepository, roomsRepository, usersRepository } from "../repository.js";
import { updateUserFormSchema } from "../zod-schemas/update-user-form.js";
import z from "zod";

export const acceptFriendRequestHandler = async (req: Request, res: Response): Promise<void> => {
    // let userSession: UserSession = req.userSession;
    let { friend_id } = req.body;

    let friend_request = await friendsRepository.acceptFriend(friend_id);
    let chat = await chatsRepository.createChat();
    let chat_member_1 = await chatMembersRepository.addChatMember(chat._id!, (friend_request.inviter as RefDocument)._ref);
    let chat_member_2 = await chatMembersRepository.addChatMember(chat._id!, (friend_request.user as RefDocument)._ref);

    res.status(200).json({ status: 'success', message: 'user accepted successfuly!', data: { friend_request, chat, chat_member_1, chat_member_2 } });
}

export const getUserChatsHandler = async (req: Request, res: Response): Promise<void> => {
    let userSession: UserSession = req.userSession!;
    let chats = await chatsRepository.getRecentChats(userSession.user_id!);

    res.status(200).json({
        status: 'success',
        data: chats
    });
}

export const getFriendRequestsHandler = async (req: Request, res: Response): Promise<void> => {
    let user_info = req.userSession!;

    let friendRequests = await friendsRepository.getFriendRequests(user_info.user_id!);

    res.status(200).json({
        status: 'success',
        data: friendRequests
    });
}

export const getFriendsHandler = async (req: Request, res: Response): Promise<void> => {
    let user_info = req.userSession!;

    let friendRequests = await friendsRepository.getFriends(user_info.user_id!);

    res.status(200).json({
        status: 'success',
        data: friendRequests
    });
}

export const addFriendHandler = async (req: Request, res: Response): Promise<void> => {
    let user_id = req.userSession!.user_id!;
    let { friend_id } = req.body;

    let data = await friendsRepository.addFriend(user_id, friend_id);

    res.status(200).json({ status: 'success', message: 'Invite sent', data });
}


export const rejectFriendRequestHandler = async (req: Request, res: Response): Promise<void> => {
    let { friend_id } = req.body;
    let data = await friendsRepository.rejectFriend(friend_id);
    res.status(200).json({ status: 'success', message: 'user rejected successfuly!', data });
}

export const peopleMayKnowHandler = async (req: Request, res: Response): Promise<void> => {
    let userSession = req.userSession!;

    let peopleMayKnow = await friendsRepository.getPeopleMayKnow(userSession.user_id!);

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
    await usersRepository.updateUser(userSession.user_id!, result.data);
    const user = await usersRepository.getUser(userSession.user_id!);

    res.status(200).json({ status: 'success', message: 'user info updated successfuly!', data: user });
}

export const getCurrentUserHandler = async (req: Request, res: Response): Promise<void> => {
    let user_info = req.userSession!;
    let user = await usersRepository.getUser(user_info.user_id!);

    res.status(200).json({
        status: 'success',
        data: user
    });
}

export const getUserRoomsHandler = async (req: Request, res: Response): Promise<void> => {
    let userSession = req.userSession!;
    const rooms = await roomsRepository.getRooms(userSession.user_id!);
    res.status(200).json({
        status: 'success',
        data: rooms
    });
}
