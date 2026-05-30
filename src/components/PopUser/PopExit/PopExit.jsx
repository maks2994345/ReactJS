import {
    SPopExit,
    SPopExitBlock,
    SPopExitBlockTitle, SPopExitButtonNo, SPopExitButtonYes,
    SPopExitContainer,
    SPopExitForm,
    SPopExitFormGroup
} from "./PopExit.styled.js";
import {Link, useNavigate} from "react-router-dom";


function PopExit({setIsAuth}) {
    const navigate = useNavigate()

    const handleLogout = (e) => {
        e.preventDefault();
        setIsAuth(false);
        navigate("/sign-in")
    }

    return(
        <SPopExit>
            <SPopExitContainer>
                <SPopExitBlock>
                    <SPopExitBlockTitle>
                        <h2>Выйти из аккаунта?</h2>
                    </SPopExitBlockTitle>
                    <SPopExitForm>
                        <SPopExitFormGroup>
                            <SPopExitButtonYes onClick={handleLogout}>
                                Да, выйти
                            </SPopExitButtonYes>
                            <SPopExitButtonNo>
                               <Link to="/">Нет, остаться</Link>
                            </SPopExitButtonNo>
                        </SPopExitFormGroup>
                    </SPopExitForm>
                </SPopExitBlock>
            </SPopExitContainer>
        </SPopExit>
    )
}

export default PopExit;