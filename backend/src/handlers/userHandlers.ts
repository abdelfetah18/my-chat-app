import { type Response, type Request } from "express";
import { chatMembersRepository, chatsRepository, friendsRepository, roomsRepository, usersRepository } from "../repository.js";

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
    let user_info = req.userSession!;
    let { username, bio } = req.body;

    let user = await usersRepository.updateUser(user_info.user_id!, { username, bio });

    res.status(200).json({ status: 'success', message: 'user info updated successfuly!', data: user });
}

export const uploadUserProfileImageHandler = async (req: Request, res: Response) => {
    try {
        let file_path = './' + req.file?.path;
        let user_info = req.userSession!;

        let asset = await usersRepository.uploadProfileImage(user_info.user_id!, file_path);

        res.setHeader('Access-Control-Allow-Origin', '*');
        res.status(200).json({ status: 'success', message: 'Uploaded successfuly!', data: asset });
    } catch (error) {
        res.status(200).json({ status: "error", error, message: "Something went wrong!" });
    }
}

export const uploadUserCoverImageHandler = async (req: Request, res: Response) => {
    try {
        let file_path = './' + req.file?.path;
        let user_info = req.userSession!;

        let asset = await usersRepository.uploadCoverImage(user_info.user_id!, file_path);

        res.setHeader('Access-Control-Allow-Origin', '*');
        res.status(200).json({ status: 'success', message: 'Uploaded successfuly!', data: asset });
    } catch (error) {
        res.status(200).json({ status: "error", error, message: "Something went wrong!" });
    }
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
