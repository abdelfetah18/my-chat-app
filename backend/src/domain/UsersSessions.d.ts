interface UserSession {
    access_token: string;
    user: User;
}

interface UserCredentials {
    username: string;
    password: string;
}

class UsersSessions {
    client: DatabaseClient;

    signIn(userCredentials: UserCredentials): Promise<UserSession | null>;
    signUp(signUpForm: SignUpForm): Promise<User>;
}