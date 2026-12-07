import { useCallback, useEffect, useState } from 'react';
import { apiRequest } from '../api/client';
import { useToast } from '../contexts/ToastContext';

export function useBooks() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const notify = useToast();

    const refresh = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const result = await apiRequest('/libros');
            setBooks(Array.isArray(result) ? result : result?.data || []);
        } catch (requestError) {
            setError(requestError.status === 401 ? 'Tu sesión terminó. Vuelve a iniciar sesión.' : requestError.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { refresh(); }, [refresh]);

    const save = useCallback(async (book, id = null) => {
        await apiRequest(id ? `/libros/${encodeURIComponent(id)}` : '/libros', {
            method: id ? 'PUT' : 'POST',
            body: book,
        });
        await refresh();
        notify(id ? 'Los cambios del libro se guardaron.' : 'El libro ya está en tu biblioteca.');
    }, [notify, refresh]);

    const remove = useCallback(async (book) => {
        const id = book.id ?? book._id;
        await apiRequest(`/libros/${encodeURIComponent(id)}`, { method: 'DELETE' });
        await refresh();
        notify('El libro se quitó de tu colección.', 'info');
    }, [notify, refresh]);

    return { books, loading, error, refresh, save, remove };
}
