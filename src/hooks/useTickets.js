import { useData } from '../context/DataContext';
import { useMemo, useCallback } from 'react';

export function useTickets() {
    const { tickets, loading, error, refreshTickets, deleteTicket, createTicket, updateTicket } = useData();

    const ticketsByStatus = useMemo(() => {
        return {
            todo: tickets.filter(t => t.status === 'Backlog' || t.status === 'To Do'),
            inProgress: tickets.filter(t => t.status === 'In Progress'),
            done: tickets.filter(t => t.status === 'Done'),
        };
    }, [tickets]);

    const getTicketById = useCallback((id) => {
        return tickets.find(t => t.id === id);
    }, [tickets]);

    return {
        tickets,
        ticketsByStatus: {
            ...ticketsByStatus,
            backlog: ticketsByStatus.todo,
        },
        getTicketById,
        loading,
        error,
        refreshTickets,
        deleteTicket,
        createTicket,
        updateTicket,
    };
}
