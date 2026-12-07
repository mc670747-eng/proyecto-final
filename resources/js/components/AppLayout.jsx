import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Aperture, ArrowUpRight, BookOpen, Bookmark, ChevronRight, CircleUserRound, Compass, Feather, LayoutDashboard, LogOut, Search, UsersRound } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';

const navigation = [
    { to: '/dashboard', label: 'Inicio', icon: LayoutDashboard },
    { to: '/libros', label: 'Mi colección', icon: BookOpen },
    { to: '/generos', label: 'Géneros', icon: Compass },
    { to: '/autores', label: 'Autores', icon: UsersRound },
];

const pageNames = {
    '/dashboard': 'Tu biblioteca',
    '/libros': 'Mi colección',
    '/generos': 'Explorar géneros',
    '/autores': 'Autores',
    '/perfil': 'Mi perfil',
};

export default function AppLayout() {
    const { user, logout } = useAuth();
    const notify = useToast();
    const navigate = useNavigate();
    const location = useLocation();
    const title = pageNames[location.pathname] || 'Tu biblioteca';
    const initials = (user?.name || 'Lector').split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase();

    async function handleLogout() {
        await logout();
        notify('Has cerrado sesión. ¡Hasta pronto!', 'info');
        navigate('/login');
    }

    return (
        <div className="app-shell">
            <aside className="sidebar">
                <NavLink className="brand" to="/dashboard" aria-label="Nimbo, inicio">
                    <span className="brand__mark"><Aperture size={23} strokeWidth={2.2} /></span>
                    <span className="brand__name">nimbo<span>.</span></span>
                </NavLink>

                <div className="sidebar__label">ESPACIO PERSONAL</div>
                <nav className="sidebar-nav" aria-label="Navegación principal">
                    {navigation.map(({ to, label, icon: Icon }) => (
                        <NavLink key={to} to={to} aria-label={label} className={({ isActive }) => `nav-link${isActive ? ' nav-link--active' : ''}`}>
                            <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
                            {label === 'Mi colección' && <span className="nav-link__spark">✦</span>}
                        </NavLink>
                    ))}
                </nav>

                <div className="sidebar__quote">
                    <span className="sidebar__quote-icon"><Feather size={17} /></span>
                    <p>«Un libro es un sueño que tienes en tus manos.»</p>
                    <span className="sidebar__quote-by">— Neil Gaiman</span>
                </div>

                <div className="sidebar__bottom">
                    <div className="sidebar__plan"><span className="online-dot" /> Biblioteca sincronizada <ArrowUpRight size={14} /></div>
                    <NavLink to="/perfil" className={`profile-mini${location.pathname === '/perfil' ? ' profile-mini--active' : ''}`}>
                        <span className="avatar">{initials}</span>
                        <span className="profile-mini__text"><strong>{user?.name || 'Lector'}</strong><small>Plan personal</small></span>
                        <ChevronRight className="profile-mini__chevron" size={17} />
                    </NavLink>
                    <button className="sidebar-logout" onClick={handleLogout}><LogOut size={16} /> Cerrar sesión</button>
                </div>
            </aside>

            <div className="workspace">
                <header className="topbar">
                    <div className="topbar__breadcrumb"><span>Mi espacio</span><ChevronRight size={15} /><strong>{title}</strong></div>
                    <div className="topbar__actions">
                        <div className="topbar__today"><span className="online-dot" /> Tu rincón de lectura</div>
                        <button className="icon-button topbar__search" aria-label="Buscar libros" onClick={() => navigate('/libros')}><Search size={19} /></button>
                        <NavLink className="topbar__avatar" to="/perfil" aria-label="Ver perfil"><span className="avatar avatar--small">{initials}</span></NavLink>
                    </div>
                </header>
                <main className="main-content"><Outlet /></main>
                <footer className="app-footer"><span><Bookmark size={14} /> Un buen libro siempre encuentra su momento.</span><span>NIMBO · HECHO PARA LEER</span></footer>
            </div>
        </div>
    );
}
