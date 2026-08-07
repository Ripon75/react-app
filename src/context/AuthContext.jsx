import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { loginRequest } from '../api/auth';

const AuthContext = createContext(null);

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';

const readStoredAuth = () => {
    const token = localStorage.getItem(TOKEN_KEY);
    const userRaw = localStorage.getItem(USER_KEY);

    if (!token || !userRaw) {
        return { token: null, user: null };
    }

    try {
        return { token, user: JSON.parse(userRaw) };
    } catch {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        return { token: null, user: null };
    }
};

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const stored = readStoredAuth();
        setToken(stored.token);
        setUser(stored.user);
        setIsLoading(false);
    }, []);

    const login = useCallback(async (phoneNumber, password) => {
        const response = await loginRequest({
            phone_number: phoneNumber,
            password,
        });

        if (!response.success || !response.result?.token) {
            throw new Error(response.msg || 'Login failed');
        }

        const { user: loggedInUser, token: authToken } = response.result;

        localStorage.setItem(TOKEN_KEY, authToken);
        localStorage.setItem(USER_KEY, JSON.stringify(loggedInUser));

        setToken(authToken);
        setUser(loggedInUser);

        return loggedInUser;
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        setToken(null);
        setUser(null);
    }, []);

    const value = useMemo(
        () => ({
            user,
            token,
            isAuthenticated: Boolean(token),
            isLoading,
            login,
            logout,
        }),
        [user, token, isLoading, login, logout],
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }

    return context;
}
