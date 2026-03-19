import { useState } from "react";
 import "./Age.css";
function Age() {
    const [dob, setDob] = useState("");
    const [age, setAge] = useState(null);
    const findAge = () => {
        if (dob) {
            let todayDate = new Date();
            let birthDate = new Date(dob);

            let years = todayDate.getFullYear() - birthDate.getFullYear();
            let months = todayDate.getMonth() - birthDate.getMonth();
            let days = todayDate.getDate() - birthDate.getDate();
            setAge({years, months, days});
        }
    };
    return (
        <div className="age-box">
            <input type="date" value={dob} onChange = {(e) => setDob(e.target.value)} />
            <button id="btn" onClick={findAge}>Calculate Age</button>
            {age && (
                <p>
                    Your Age is
                    <br />
                    {age.years}years,
                    <br />
                    {age.months}month,
                    <br />
                    {age.days}day
                </p>
            )}
        </div>
    );
};

export default Age;