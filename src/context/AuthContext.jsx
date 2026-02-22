import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const isClerkEnabled = false;

export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('task_forge_user');
        if (storedUser) {
            setIsAuthenticated(true);
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const login = useCallback(async (credentials) => {
        setError(null);
        try {
            const response = await api.get(`/users?email=${credentials.email}`);
            const foundUser = response.data[0];

            if (foundUser && (!foundUser.password || foundUser.password === credentials.password)) {
                localStorage.setItem('task_forge_user', JSON.stringify(foundUser));
                setIsAuthenticated(true);
                setUser(foundUser);
            } else {
                throw new Error("Email ou mot de passe invalide");
            }
        } catch (err) {
            setError(err.message || "La connexion a échoué");
            throw err;
        }
    }, []);

    const signUp = useCallback(async (userData) => {
        setError(null);
        try {
            const check = await api.get(`/users?email=${userData.email}`);
            if (check.data.length > 0) throw new Error("Cet e-mail existe déjà");

            const response = await api.post('/users', {
                ...userData,
                id: crypto.randomUUID()
            });

            localStorage.setItem('task_forge_user', JSON.stringify(response.data));
            setIsAuthenticated(true);
            setUser(response.data);
        } catch (err) {
            setError(err.message || "L'inscription a échoué");
            throw err;
        }
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem('task_forge_user');
        setIsAuthenticated(false);
        setUser(null);
    }, []);

    return (
        <AuthContext.Provider value={{ isAuthenticated, login, signUp, logout, user, error }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within an AuthProvider');
    return context;
};
