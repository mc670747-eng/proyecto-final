import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Eye, LockKeyhole, Mail, UserRound } from 'lucide-react';
import { getSpanishErrorMessage } from '../api/errorMessages';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';

export default function AuthPage({ mode = 'login' }) {
    const isRegister = mode === 'register';
    const { user, login, register } = useAuth();
    const notify = useToast();
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: '', email: '', password: '', password_confirmation: '' });
    const [errors, setErrors] = useState({});
    const [busy, setBusy] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    if (user) return <Navigate to="/dashboard" replace />;

    function update(event) {
        setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
        setErrors((current) => ({ ...current, [event.target.name]: undefined }));
    }

    async function submit(event) {
        event.preventDefault();
        if (isRegister) {
            const passwordErrors = [];

            if (form.password.length < 8) passwordErrors.push('Debe tener al menos 8 caracteres.');
            if (!/\p{Lu}/u.test(form.password)) passwordErrors.push('Debe incluir una letra mayúscula.');
            if (!/\p{N}/u.test(form.password)) passwordErrors.push('Debe incluir un número.');
            if (!/[\p{Z}\p{S}\p{P}]/u.test(form.password)) passwordErrors.push('Debe incluir un carácter especial.');

            if (passwordErrors.length > 0) {
                const message = `La contraseña: ${passwordErrors.join(' ')}`;
                setErrors({ password: [message] });
                notify(message, 'error');
                return;
            }

            if (form.password !== form.password_confirmation) {
                const message = 'La confirmación de la contraseña no coincide.';
                setErrors({ password_confirmation: [message] });
                notify(message, 'error');
                return;
            }
        }

        setBusy(true);
        setErrors({});
        try {
            if (isRegister) {
                await register(form);
                notify('¡Tu cuenta está lista! Bienvenido a Nimbo.');
            } else {
                await login({ email: form.email, password: form.password });
                notify('Qué gusto verte de nuevo.');
            }
            navigate('/dashboard', { replace: true });
        } catch (error) {
            setErrors(error.errors || {});
            notify(error.status === 401 ? 'Revisa tu correo y contraseña.' : getSpanishErrorMessage(error), 'error');
        } finally {
            setBusy(false);
        }
    }

    const fieldError = (name) => errors[name]?.[0];

    return (
        <main className="auth-page">
            <section className="auth-form-panel">
                <Link to="/" className="auth-back"><ArrowLeft size={16} /> Volver al inicio</Link>
                <div className="auth-form-wrap">
                    <div className="auth-heading"><span className="auth-kicker">{isRegister ? 'UN BUEN LUGAR PARA EMPEZAR' : 'TU ESTANTE TE EXTRAÑA'}</span><h2>{isRegister ? 'Crea tu espacio' : 'Qué gusto verte'}</h2><p>{isRegister ? 'Tu próxima gran lectura empieza aquí.' : 'Entra y vuelve al capítulo donde te quedaste.'}</p></div>

                    <form className="auth-form" onSubmit={submit} noValidate>
                        {isRegister && <label className="field"><span>Tu nombre</span><div className={`field__control${fieldError('name') ? ' field__control--error' : ''}`}><UserRound size={17} /><input autoComplete="name" name="name" value={form.name} onChange={update} placeholder="¿Cómo te llamas?" required maxLength={120} /></div>{fieldError('name') && <small className="field__error">{fieldError('name')}</small>}</label>}
                        <label className="field"><span>Correo electrónico</span><div className={`field__control${fieldError('email') ? ' field__control--error' : ''}`}><Mail size={17} /><input type="email" autoComplete="email" name="email" value={form.email} onChange={update} placeholder="tu@correo.com" required maxLength={255} /></div>{fieldError('email') && <small className="field__error">{fieldError('email')}</small>}</label>
                        <label className="field"><span>Contraseña</span><div className={`field__control${fieldError('password') ? ' field__control--error' : ''}`}><LockKeyhole size={17} /><input type={showPassword ? 'text' : 'password'} autoComplete={isRegister ? 'new-password' : 'current-password'} name="password" value={form.password} onChange={update} placeholder={isRegister ? 'Al menos 8 caracteres' : 'Tu contraseña'} required minLength={8} /><button className="field__reveal" type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Mostrar u ocultar contraseña"><Eye size={16} /></button></div>{fieldError('password') ? <small className="field__error">{fieldError('password')}</small> : isRegister && <small className="field__hint">Mínimo 8 caracteres, una mayúscula, un número y un carácter especial.</small>}</label>
                        {isRegister && <label className="field"><span>Confirma tu contraseña</span><div className={`field__control${fieldError('password_confirmation') ? ' field__control--error' : ''}`}><LockKeyhole size={17} /><input type={showPassword ? 'text' : 'password'} autoComplete="new-password" name="password_confirmation" value={form.password_confirmation} onChange={update} placeholder="Escríbela de nuevo" required minLength={8} /></div>{fieldError('password_confirmation') && <small className="field__error">{fieldError('password_confirmation')}</small>}</label>}
                        {!isRegister && <div className="auth-form__meta"><span><span className="online-dot" /> Sesión protegida</span><span>Tu lectura te espera</span></div>}
                        <button className="button button--primary button--wide auth-submit" type="submit" disabled={busy}>{busy ? 'Un momento…' : isRegister ? 'Crear mi cuenta' : 'Entrar a mi biblioteca'}<ArrowRight size={17} /></button>
                    </form>
                    <p className="auth-switch">{isRegister ? '¿Ya tienes una cuenta?' : '¿Todavía no tienes tu espacio?'} <Link to={isRegister ? '/login' : '/registro'}>{isRegister ? 'Inicia sesión' : 'Regístrate gratis'}</Link></p>
                    <p className="auth-terms">Al continuar, tus libros y datos permanecen solo en tu cuenta personal.</p>
                </div>
            </section>
        </main>
    );
}
