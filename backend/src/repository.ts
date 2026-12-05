import { client } from "./database/client.js";
import ChatMembersRepository from "./libs/repositories/ChatMembersRepository.js";
import ChatsRepository from "./libs/repositories/ChatsRepository.js";
import DBClient from "./libs/database/DatabaseClient.js";
import RoomMembersRepository from "./libs/repositories/RoomMembersRepository.js";
import RoomsRepository from "./libs/repositories/RoomsRepository.js";
import UsersRepository from "./libs/repositories/UsersRepository.js";
import MessagesRepository from "./libs/repositories/MessagesRepository.js";
import UsersSessionsRepository from "./libs/repositories/UserSessionRepository.js";
import FriendsRepository from "./libs/repositories/FriendsRepository.js";
import AssetsRepository from "./libs/repositories/AssetsRepository.js";
import RoomInvitesRepository from "./libs/repositories/RoomInvitesRepository.js";

const dbClient = new DBClient(client);

const usersRepository = new UsersRepository(dbClient);
const roomsRepository = new RoomsRepository(dbClient);
const chatsRepository = new ChatsRepository(dbClient);
const roomMembersRepository = new RoomMembersRepository(dbClient);
const chatMembersRepository = new ChatMembersRepository(dbClient);
const messagesRepository = new MessagesRepository(dbClient);
const usersSessionsRepository = new UsersSessionsRepository(dbClient);
const friendsRepository = new FriendsRepository(dbClient);
const assetsRepository = new AssetsRepository(dbClient);
const roomInvitesRepository = new RoomInvitesRepository(dbClient);


export {
    usersRepository,
    roomsRepository,
    chatsRepository,
    roomMembersRepository,
    chatMembersRepository,
    messagesRepository,
    usersSessionsRepository,
    friendsRepository,
    assetsRepository,
    roomInvitesRepository,
};
