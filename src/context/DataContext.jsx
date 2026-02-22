import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';


const DataContext = createContext();

export const DataProvider = ({ children }) => {
    const [tickets, setTickets] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchTickets = useCallback(async () => {
        try {
            setLoading(true);
            const response = await api.get('/tickets');
            setTickets(response.data);
            setError(null);
        } catch (err) {
            setError("Erreur lors du chargement des tickets");
        } finally {
            setLoading(false);
        }
    }, []);

    const fetchUsers = useCallback(async () => {
        try {
            const response = await api.get('/users');
            setUsers(response.data);
        } catch (err) {
            console.error("Erreur lors du chargement des utilisateurs");
        }
    }, []);

    useEffect(() => {
        fetchTickets();
        fetchUsers();
    }, [fetchTickets, fetchUsers]);

    const deleteTicket = useCallback(async (id) => {
        try {
            await api.delete(`/tickets/${id}`);
            setTickets(prev => prev.filter(t => t.id !== id));
        } catch (err) {
            throw new Error("Échec de la suppression");
        }
    }, []);

    const createTicket = useCallback(async (ticket) => {
        try {
            const response = await api.post('/tickets', {
                ...ticket,
                id: crypto.randomUUID()
            });
            setTickets(prev => [...prev, response.data]);
        } catch (err) {
            throw new Error("Échec de la création");
        }
    }, []);

    const updateTicket = useCallback(async (id, ticketData) => {
        try {
            const response = await api.patch(`/tickets/${id}`, ticketData);
            setTickets(prev => prev.map(t => t.id === id ? response.data : t));
        } catch (err) {
            throw new Error("Échec de la mise à jour");
        }
    }, []);

    const value = {
        tickets,
        users,
        loading,
        error,
        refreshTickets: fetchTickets,
        deleteTicket,
        createTicket,
        updateTicket
    };

    return (
        <DataContext.Provider value={value}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => {
    const context = useContext(DataContext);
    if (!context) throw new Error('useData must be used within a DataProvider');
    return context;
};
