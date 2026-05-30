import SignUp from "../components/SignInSignUp/SignUp.jsx";
import {useState} from "react";

const SignUpPage = ({setIsAuth}) => {
    const [isSignUp, setIsSignUp] = useState(true)

    return <SignUp isSignUp={isSignUp} setIsAuth={setIsAuth}/>
}

export default SignUpPage;