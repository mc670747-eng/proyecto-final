import { CalendarDays, CheckCircle2, Fingerprint, Mail, ShieldCheck, UserRound } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function ProfilePage() {
    const { user } = useAuth();
    const initials = (user?.name || 'Lector').split(' ').map((part) => part[0]).slice(0, 2).join('').toLocaleUpperCase();
    const createdAt = user?.created_at ? new Intl.DateTimeFormat('es-MX', { dateStyle: 'long' }).format(new Date(user.created_at)) : 'Cuenta personal';

    return (
        <div className="page">
            <section className="page-intro"><div className="page-intro__icon page-intro__icon--lavender"><UserRound size={23} /></div><div><span className="eyebrow">ESTE RINCÓN ES TUYO</span><h1>Tu perfil de lector</h1><p>Los detalles de la cuenta que guarda tus historias.</p></div></section>
            <section className="profile-hero"><div className="profile-hero__avatar">{initials}<span><CheckCircle2 size={15} /></span></div><div className="profile-hero__identity"><span className="eyebrow eyebrow--light">LECTOR NIMBO</span><h2>{user?.name || 'Lector'}</h2><p>{user?.email}</p></div><div className="profile-hero__stamp"><Fingerprint size={19} /><span>CUENTA<br />PERSONAL</span></div><div className="profile-hero__shape" /></section>
            <section className="profile-details"><div className="section-heading"><div><span className="eyebrow">TU CUENTA</span><h2>Un poco sobre ti</h2></div></div><div className="profile-info-grid"><article className="profile-info"><span className="profile-info__icon"><UserRound size={18} /></span><div><span className="eyebrow">NOMBRE</span><strong>{user?.name || '—'}</strong></div></article><article className="profile-info"><span className="profile-info__icon profile-info__icon--peach"><Mail size={18} /></span><div><span className="eyebrow">CORREO ELECTRÓNICO</span><strong>{user?.email || '—'}</strong></div></article><article className="profile-info"><span className="profile-info__icon profile-info__icon--mint"><CalendarDays size={18} /></span><div><span className="eyebrow">DESDE</span><strong>{createdAt}</strong></div></article></div></section>
            <section className="security-note"><span className="security-note__icon"><ShieldCheck size={21} /></span><div><strong>Tu espacio es solo tuyo</strong><p>Tu colección está protegida y asociada a esta cuenta. Al cerrar sesión, tendrás que volver a iniciar sesión para acceder a tus libros.</p></div><CheckCircle2 className="security-note__check" size={18} /></section>
        </div>
    );
}
