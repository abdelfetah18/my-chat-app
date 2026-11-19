

import JWT from "jsonwebtoken"
import bcrypt from "bcrypt";
import { USER_PROPS } from "../database/props.js";
import { env } from "../../env.js";
import type { SignUpForm } from "../../zod-schemas/signup-form.js";

export default class UsersSessionsRepository implements UsersSessions {
    client: DatabaseClient;
    constructor(client: DatabaseClient) {
        this.client = client
    }

    async signIn(userCredentials: UserCredentials): Promise<UserSession> {
        let username_and_password = await this.client.get<{ username: string }, UserCredentials>(`*[_type=="user" && username.current==$username]{ username, password }[0]`, { username: userCredentials.username });
        if (!username_and_password) {
            return { access_token: '' };
        }

        let verify_password = await bcrypt.compare(userCredentials.password, username_and_password.password);
        if (!verify_password) {
            return { access_token: '' };
        }

        let user = await this.client.get<{ username: string }, User>(`*[_type=="user" && username.current==$username]${USER_PROPS}[0]`, { username: userCredentials.username });
        let access_token = JWT.sign({ user_id: user._id, username: user.username }, env.JWT_KEY || "", { algorithm: "HS256", expiresIn: 1000 * 60 * 60 * 24 });

        return { access_token, user_id: user._id! };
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