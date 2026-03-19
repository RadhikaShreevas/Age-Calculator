import { useState } from "react";
function Password() {
    const [val, setVal] = useState("");
    const [showPass, setShowPass] = useState(false);

    const passwordToggle = () => {
        if (val !== "") { setShowPass(!showPass); }
    };
    return (

        <div className="P">

            <input type={showPass ? "text" : "password"} value={val}
                onChange={(e) => setVal(e.target.value)} id={IN}/>
            <button onClick={passwordToggle}>{showPass ? "Hide Password" : "Show Password"} id={Btn}</button>
        </div>


    );

}
export default Password;