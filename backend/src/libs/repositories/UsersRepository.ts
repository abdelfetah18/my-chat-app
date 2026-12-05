import { USER_PROPS } from "../database/props.js";
import type { UpdateUserForm } from "../../zod-schemas/update-user-form.js";

export default class UsersRepository {
    client: DatabaseClient;
    constructor(client: DatabaseClient) {
        this.client = client
    }

    async getUser(user_id: string): Promise<User> {
        return await this.client.get<{ user_id: string }, User>(`*[_type=="user" && _id==$user_id][0]${USER_PROPS}`, { user_id });
    }

    async getByUsername(username: string): Promise<User> {
        return await this.client.get<{ username: string }, User>(`*[_type=="user" && username.current==$username][0]${USER_PROPS}`, { username });
    }

    async updateUser(user_id: string, updateUserForm: UpdateUserForm) {
        const profileImage = updateUserForm.profileImageId ? {
            _type: 'image',
            asset: {
                _type: "reference",
                _ref: updateUserForm.profileImageId,
            }
        } : null;

        const coverImage = updateUserForm.coverImageId ? {
            _type: 'image',
            asset: {
                _type: "reference",
                _ref: updateUserForm.coverImageId,
            }
        } : null;

        return await this.client.update(user_id, {
            username: { current: updateUserForm.username },
            bio: updateUserForm.bio,
            profile_image: profileImage,
            cover_image: coverImage,
        });
    }
}