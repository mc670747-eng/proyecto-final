import { translateValidationMessage } from './errorMessages';

const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
const TOKEN_KEY = 'nimbo_token';

export const getToken = () => window.localStorage.getItem(TOKEN_KEY);
export const saveToken = (token) => window.localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => window.localStorage.removeItem(TOKEN_KEY);

export async function apiRequest(path, { method = 'GET', body, token = getToken() } = {}) {
    if (import.meta.env.VITE_GITHUB_PAGES === 'true' && !API_URL) {
        throw new Error('La página está publicada, pero aún falta conectar la API de Laravel. Configura VITE_API_URL en las variables de GitHub Actions.');
    }

    let response;

    try {
        response = await fetch(`${API_URL}/api${path}`, {
            method,
            headers: {
                Accept: 'application/json',
                ...(body ? { 'Content-Type': 'application/json' } : {}),
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
            ...(body ? { body: JSON.stringify(body) } : {}),
        });
    } catch {
        throw new Error('No se pudo conectar con la API. Comprueba que Laravel esté iniciado y que VITE_API_URL apunte al servidor.');
    }

    const data = response.status === 204 ? null : await response.json().catch(() => null);

    if (!response.ok) {
        const validationErrors = Object.fromEntries(
            Object.entries(data?.errors || {}).map(([field, messages]) => [
                field,
                messages.map((message) => translateValidationMessage(message, field)),
            ]),
        );
        const error = new Error(translateValidationMessage(data?.message || 'No se pudo completar la solicitud.'));
        error.status = response.status;
        error.errors = validationErrors;
        throw error;
    }

    return data;
}

export function getBookId(book) {
    return String(book.id ?? book._id ?? '');
}
