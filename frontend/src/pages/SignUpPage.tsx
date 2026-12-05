import { useState, type SubmitEvent } from "react";
import useUserSession from "../hooks/useUserSession";
import Loading from '../components/Loading';
import { Link, useNavigate } from "react-router";
import FormError from "../utils/FormError";
import Input from "../components/Input";

export default function SignUpPage() {
    const navigate = useNavigate();
    const { signUpHandler } = useUserSession();

    const [username, setUsername] = useState('');
    const [usernameError, setUsernameError] = useState<string | undefined>(undefined);

    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState<string | undefined>(undefined);

    const [password, setPassword] = useState('');
    const [passwordError, setPasswordError] = useState<string | undefined>(undefined);

    const [isLoading, setIsLoading] = useState(false);

    function resetErrors() {
        setUsernameError(undefined);
        setEmailError(undefined);
        setPasswordError(undefined);
    }

    function setErrors(formError: FormError) {
        setUsernameError(formError.errors["username"].join("\n"));
        setEmailError(formError.errors["email"].join("\n"));
        setPasswordError(formError.errors["password"].join("\n"));
    }

    async function submitHandler(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        try {
            setIsLoading(true);
            resetErrors();
            await signUpHandler({ username, password, email });
            navigate("/sign_in");
        } catch (error) {
            if (error instanceof FormError) {
                setErrors(error);
            } else {
                throw error;
            }
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <form onSubmit={submitHandler} className='flex flex-col w-1/2 items-center justify-center mt-10'>
            <div className="flex flex-col w-full gap-4 items-center">
                <Input
                    label="Username"
                    defaultValue={username}
                    onChange={setUsername}
                    type="text"
                    placeholder="Type your username"
                    error={usernameError}
                />
                <Input
                    label="Email"
                    defaultValue={email}
                    onChange={setEmail}
                    type="email"
                    placeholder="Type your email"
                    error={emailError}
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
                <div>Already have an account?</div>
                <Link to={"/sign_in"} className="text-primaryColor font-semibold cursor-pointer active:scale-105 duration-300 select-none">Sign In</Link>
            </div>
            <div className="flex flex-col w-full items-center mt-8">
                <button type="submit" className="w-full text-center rounded-full font-bold text-base bg-purple-400 hover:bg-purple-600 px-4 py-2 text-white cursor-pointer" >Sign Up</button>
            </div>
            {isLoading && <Loading />}
        </form>
    )
}