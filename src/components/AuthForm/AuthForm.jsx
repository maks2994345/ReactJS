import {Link, useNavigate} from "react-router-dom";
import {
    Modal,
    ModalBlock,
    ModalButtonSignUp, ModalFormGroup,
    ModalFormLogin,
    ModalTitle,
    SSignUpContainer
} from "./AuthFormStyled.js";
import {useState} from "react";
import {signIn, signUp} from "../../services/auth.js";
import BaseInput from "./BaseInput.jsx";

function AuthForm({setIsAuth, isSignUp}) {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        login: "",
        password: "",
    })

    const [errors, setErrors] = useState({
        name: "",
        login: "",
        password: "",
    });

    const [error, setError] = useState()

    const validateForm = () => {
        const newErrors = {name: "", login: "", password: ""};
        let isValid = true;

        if (isSignUp && !formData.name.trim()) {
            newErrors.name = true
            setError("Заполните все поля")
            isValid = false;
        }

        if (!formData.login.trim()) {
            newErrors.login = true
            setError("Заполните все поля!")
            isValid = false;
        }

        if (!formData.password.trim()) {
            newErrors.password = true
            setError("Заполните все поля!")
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    }

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData({
            ...formData,
            [name]: value,
        })
        setErrors({...errors, [name]: false})
        setError("")
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) {
            return
        }

        try {
            const data = !isSignUp
                ? await signIn({login: formData.login, password: formData.password})
                : await signUp(formData)

            if (data) {
                setIsAuth(true)
                localStorage.setItem("userInfo", JSON.stringify(data))
                navigate("/")
            }
        } catch (error) {
            setError(error.message)
        }
    }
    return (
        <>
            <SSignUpContainer>
                <Modal>
                    <ModalBlock>
                        <ModalTitle>
                            <h2>
                                {
                                    isSignUp
                                        ? "Регистрация"
                                        : "Вход"
                                }
                            </h2>
                        </ModalTitle>
                        <ModalFormLogin id="formLogUp" action="#" onSubmit={handleSubmit}>
                            {
                                isSignUp &&
                                (
                                    <BaseInput
                                        error={errors.name}
                                        type="text"
                                        name="name"
                                        id="first-name"
                                        placeholder="Имя"
                                        value={formData.name}
                                        onChange={handleChange}
                                    />
                                )
                            }
                            <BaseInput
                                error={errors.login}
                                type="login"
                                name="login"
                                id="loginReg"
                                placeholder="Эл. почта"
                                value={formData.login}
                                onChange={handleChange}
                            />
                            <BaseInput
                                error={errors.password}
                                type="password"
                                name="password"
                                id="passwordFirst"
                                placeholder="Пароль"
                                value={formData.password}
                                onChange={handleChange}
                            />
                            {error &&
                                (<p style={{color: "red"}}>{error}</p>)
                            }

                            <ModalButtonSignUp>
                                {
                                    isSignUp
                                        ? "Зарегестрироваться"
                                        : "Войти"
                                }
                            </ModalButtonSignUp>
                            <ModalFormGroup>
                                {isSignUp &&
                                    (
                                        <p>Уже есть аккаунт? <Link to="/sign-in">Войдите здесь</Link></p>
                                    )
                                }
                                {!isSignUp &&
                                    (
                                        <>
                                            <p>Нужно зарегистрироваться?</p>
                                            <Link to="/sign-up">Регистрируйтесь здесь</Link>
                                        </>
                                    )
                                }
                            </ModalFormGroup>
                        </ModalFormLogin>
                    </ModalBlock>
                </Modal>
            </SSignUpContainer>
        </>
    )
}

export default AuthForm;