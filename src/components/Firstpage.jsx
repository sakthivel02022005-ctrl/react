
import React, { useState, createContext } from "react";
import Singup from "./Singup";
import Login from "./Login";
import Userprofile from "./Userprofile";


export const ThemeContext = createContext();
function Firstpage() {
    const [theme, setTheme] = useState("light");

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");

    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <h1>First page</h1>
            <button onClick={toggleTheme}>toggleTheme</button>
            <Singup />
            <Login />
            <Userprofile />
        </ThemeContext.Provider>

    )
}

export default Firstpage;