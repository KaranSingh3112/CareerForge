import { useEffect, useState } from "react";
import { getCurrentUser } from "../services/authService";
import { AuthContext } from "./AuthContext";

function AuthProvider({children}){
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        getCurrentUser()
        .then(({ data }) => setUser(data.user))
        .catch(() => setUser(null))
        .finally(() => setIsLoading(false));
    }, []);
    return(
        <AuthContext.Provider value={{user, setUser, isLoading}}>
            {children}
        </AuthContext.Provider>
    )
}
export default AuthProvider;