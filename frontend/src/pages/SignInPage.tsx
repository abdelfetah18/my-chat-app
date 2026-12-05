import _Navigation from "../components/_Navigation";
import { useContext, useState, type SubmitEvent } from "react";
import Loading from "../components/Loading";
import { Link, useNavigate } from "react-router";
import Input from "../components/Input";
import FormError from "../utils/FormError";
import useUserSession from "../hooks/useUserSession";
import ToastContext from "../contexts/ToastContext";

export default function SignInPage() {
    const navigate = useNavigate();
    const toastManager = useContext(ToastContext);
    const { signInHandler } = useUserSession();

    const [username, setUsername] = useState('');
    const [usernameError, setUsernameError] = useState<string | undefined>(undefined);

    const [password, setPassword] = useState('');
    const [passwordError, setPasswordError] = useState<string | undefined>(undefined);

    const [isLoading, setIsLoading] = useState(false);

    function resetErrors() {
        setUsernameError(undefined);
        setPasswordError(undefined);
    }

    function setErrors(formError: FormError) {
        setUsernameError(formError.errors["username"].join("\n"));
        setPasswordError(formError.errors["password"].join("\n"));
    }

    async function submitHandler(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        try {
            setIsLoading(true);
            resetErrors();
            await signInHandler({ username, password });
            navigate("/");
        } catch (error) {
            if (error instanceof FormError) {
                setErrors(error);
            } else {
                toastManager.alertError((error as Error)?.message || "");
                throw error;
            }
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <form onSubmit={submitHandler} className='flex flex-col w-1/2 items-center mt-10'>
            <div className="w-full flex flex-col gap-4">
                <Input
                    label="Username"
                    defaultValue={username}
                    onChange={setUsername}
                    type="text"
                    placeholder="Type your username"
                    error={usernameError}
                />
                <Input
                    label="Password"
                    defaultValue={password}
                    onChange={setPassword}
                    type="password"
                    placeholder="Type your password"
                    error={passwordError}
                />
            </div>
            <div className="w-full flex items-center gap-2 mt-4 text-sm">
                <div>{"Don't have an account?"}</div>
                <Link to={"/sign_up"} className="text-primaryColor font-semibold cursor-pointer active:scale-105 duration-300 select-none">Sign Up</Link>
            </div>
            <div className="w-full flex flex-col items-center mt-8">
                <button type="submit" className="w-full text-center font-semibold bg-primaryColor rounded-full px-8 py-2 text-gray-50 cursor-pointer hover:bg-secondaryColor active:scale-105 duration-300 select-none">Sign In</button>
            </div>
            {isLoading && <Loading />}
        </form>
    )
}