import { useState } from "react";
import { AuthContext } from "../context/AuthContext";


const getStoredUser = () => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
        return null;
    }

    try {
        const user = JSON.parse(storedUser);
        if (user && typeof user.firstName === "string") {
            return user;
        }
    } catch (error) {
        console.error("Unable to restore the saved user session:", error);
    }

    localStorage.removeItem("user");
    return null;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(getStoredUser);

    const logIn = (userInfo) => {
        console.log("Logging in user:", userInfo);
        localStorage.setItem("user", JSON.stringify(userInfo));
        setUser(userInfo);
    }

    const logOut = () => {
        console.log("Logging out user");
        setUser(null);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
    }

    const updateUser = (updatedUser) => {
        console.log("updated user",updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));
        setUser(updatedUser);
    }

    return (
        <AuthContext value={{user, logIn, logOut, updateUser}}>
            { children }
        </AuthContext>
    )
}