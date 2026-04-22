import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null); // null = not logged in

    const login = (email, password) => {
        // TODO: replace with Firebase signInWithEmailAndPassword
        // Placeholder: accept any non-empty credentials
        if (email && password) {
            setUser({ email, name: "Admin User", role: "Super Admin" });
            return true;
        }
        return false;
    };

    const signup = (name, email, password) => {
        // TODO: replace with Firebase createUserWithEmailAndPassword
        if (name && email && password) {
            setUser({ email, name, role: "Admin" });
            return true;
        }
        return false;
    };

    const logout = () => {
        // TODO: replace with Firebase signOut
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}