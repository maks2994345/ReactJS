import {ModalInput} from "./AuthFormStyled.js";

const BaseInput = ({
    tag = "input",
    id,
    name,
    placeholder = "",
    type = "text",
    error = false,
    onChange,

}) => {
    const Component = tag === "textarea" ? "textarea" : ModalInput
    return(
        <Component
            id={id}
            name={name}
            placeholder={placeholder}
            type={type}
            $error={error}
            onChange={onChange}
        />
    )
}

export default BaseInput;