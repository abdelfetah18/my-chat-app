interface UserSession {
    access_token: string;
    user_id?: string;
}

interface UserCredentials {
    username: string;
    password: string;
}

class UsersSessions {
    client: DatabaseClient;

    signIn(userCredentials: UserCredentials): Promise<UserSession>;
    signUp(signUpForm: SignUpForm): Promise<User>;
}