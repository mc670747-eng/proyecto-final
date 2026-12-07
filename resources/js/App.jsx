import { BrowserRouter, HashRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { LoaderCircle } from 'lucide-react';
import AppLayout from './components/AppLayout';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ToastProvider } from './contexts/ToastContext';
import AuthPage from './pages/AuthPage';
import AuthorsPage from './pages/AuthorsPage';
import BooksPage from './pages/BooksPage';
import DashboardPage from './pages/DashboardPage';
import GenresPage from './pages/GenresPage';
import ProfilePage from './pages/ProfilePage';

function ProtectedRoutes() {
    const { user, loading } = useAuth();
    if (loading) return <div className="screen-loader"><LoaderCircle className="loader-spin" size={27} /><span>Preparando tu biblioteca…</span></div>;
    if (!user) return <Navigate to="/login" replace />;
    return <Outlet />;
}

function GuestOnly({ children }) {
    const { user, loading } = useAuth();
    if (loading) return <div className="screen-loader"><LoaderCircle className="loader-spin" size={27} /><span>Preparando tu biblioteca…</span></div>;
    return user ? <Navigate to="/dashboard" replace /> : children;
}

function AppRoutes() {
    const Router = import.meta.env.VITE_GITHUB_PAGES === 'true' ? HashRouter : BrowserRouter;
    return <Router><Routes>
        <Route path="/login" element={<GuestOnly><AuthPage mode="login" /></GuestOnly>} />
        <Route path="/registro" element={<GuestOnly><AuthPage mode="register" /></GuestOnly>} />
        <Route element={<ProtectedRoutes />}>
            <Route element={<AppLayout />}>
                <Route index element={<Navigate to="/dashboard" replace />} />
                <Route path="dashboard" element={<DashboardPage />} />
                <Route path="libros" element={<BooksPage />} />
                <Route path="generos" element={<GenresPage />} />
                <Route path="autores" element={<AuthorsPage />} />
                <Route path="perfil" element={<ProfilePage />} />
            </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
    </Routes></Router>;
}

export default function App() {
    return <ToastProvider><AuthProvider><AppRoutes /></AuthProvider></ToastProvider>;
}
