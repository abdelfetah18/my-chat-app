

import bcrypt from "bcrypt";
import { USER_PROPS } from "../database/props.js";
import type { SignUpForm } from "../../zod-schemas/signup-form.js";
import { generateToken } from "../utils/auth.js";

export default class UsersSessionsRepository implements UsersSessions {
    client: DatabaseClient;
    constructor(client: DatabaseClient) {
        this.client = client
    }

    async signIn(userCredentials: UserCredentials): Promise<UserSession | null> {
        const username_and_password = await this.client.get<{ username: string }, UserCredentials>(`*[_type=="user" && username.current==$username]{ username, password }[0]`, { username: userCredentials.username });
        if (!username_and_password) {
            return null;
        }

        const verify_password = await bcrypt.compare(userCredentials.password, username_and_password.password);
        if (!verify_password) {
            return null;
        }

        const user = await this.client.get<{ username: string }, User>(`*[_type=="user" && username.current==$username]${USER_PROPS}[0]`, { username: userCredentials.username });
        const accessToken = generateToken({
            user: {
                _id: user._id,
                username: user.username,
                bio: user.bio,
                profile_image: user.profile_image,
                cover_image: user.cover_image,
                _createdAt: user._createdAt,
            },
        });

        return { access_token: accessToken, user };
    }

    async signUp(signUpForm: SignUpForm): Promise<User> {
        const newUser = await this.client.add("user", {
            username: { current: signUpForm.username },
            email: signUpForm.email,
            password: signUpForm.password,
            bio: "",
        });
        return await this.client.get<{ user_id: string }, User>(`*[_type=="user" && _id==$user_id][0]${USER_PROPS}`, { user_id: newUser._id });
    }
}