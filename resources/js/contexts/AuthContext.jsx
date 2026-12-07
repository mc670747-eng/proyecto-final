import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { apiRequest, clearToken, getToken, saveToken } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(Boolean(getToken()));

    useEffect(() => {
        if (!getToken()) return;

        apiRequest('/auth/user')
            .then(setUser)
            .catch(() => clearToken())
            .finally(() => setLoading(false));
    }, []);

    const authenticate = useCallback(async (endpoint, credentials) => {
        const result = await apiRequest(endpoint, { method: 'POST', body: credentials, token: null });
        saveToken(result.token);
        setUser(result.user);
        return result.user;
    }, []);

    const login = useCallback((credentials) => authenticate('/auth/login', credentials), [authenticate]);
    const register = useCallback((details) => authenticate('/auth/register', details), [authenticate]);

    const logout = useCallback(async () => {
        try {
            await apiRequest('/auth/logout', { method: 'POST' });
        } finally {
            clearToken();
            setUser(null);
        }
    }, []);

    const value = useMemo(() => ({ user, loading, login, register, logout }), [user, loading, login, register, logout]);

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth debe usarse dentro de AuthProvider.');
    return context;
}
