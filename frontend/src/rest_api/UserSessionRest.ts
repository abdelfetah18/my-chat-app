import axios from "axios";

interface UserSessionResponse<T> {
    status: string;
    data: T;
    message?: string;
};

export async function signIn(userCredentials: UserCredentials): Promise<UserSessionResponse<UserSession>> {
    return await axios.post('/api/v1/sign_in', userCredentials);
}

export async function signUp(createUserForm: CreateUserForm): Promise<UserSessionResponse<User>> {
    return await axios.post('/api/v1/sign_up', createUserForm);
}
