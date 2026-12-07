import { createContext, useCallback, useContext, useState } from 'react';
import { CheckCircle2, CircleAlert, Info, X } from 'lucide-react';

const ToastContext = createContext(null);
const icons = { success: CheckCircle2, error: CircleAlert, info: Info };

export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([]);

    const notify = useCallback((message, type = 'success') => {
        const id = `${Date.now()}-${Math.random()}`;
        setToasts((items) => [...items, { id, message, type }]);
        window.setTimeout(() => setToasts((items) => items.filter((toast) => toast.id !== id)), 4200);
    }, []);

    const dismiss = (id) => setToasts((items) => items.filter((toast) => toast.id !== id));

    return (
        <ToastContext.Provider value={notify}>
            {children}
            <div className="toast-stack" aria-live="polite" aria-relevant="additions">
                {toasts.map(({ id, message, type }) => {
                    const Icon = icons[type] || Info;
                    return (
                        <div className={`toast toast--${type}`} key={id} role="status">
                            <Icon size={19} aria-hidden="true" />
                            <span>{message}</span>
                            <button className="icon-button toast__close" onClick={() => dismiss(id)} aria-label="Cerrar aviso"><X size={16} /></button>
                        </div>
                    );
                })}
            </div>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const context = useContext(ToastContext);
    if (!context) throw new Error('useToast debe usarse dentro de ToastProvider.');
    return context;
}
