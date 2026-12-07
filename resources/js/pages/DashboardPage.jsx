import { Link } from 'react-router-dom';
import { ArrowRight, BookHeart, BookOpen, Compass, Plus, Sparkles, TrendingUp } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useBooks } from '../hooks/useBooks';
import { getBookId } from '../api/client';

const covers = ['cover--rose', 'cover--blue', 'cover--green', 'cover--gold', 'cover--lilac'];

export default function DashboardPage() {
    const { user } = useAuth();
    const { books, loading, error } = useBooks();
    const firstName = (user?.name || 'lector').split(' ')[0];
    const genres = [...new Set(books.map((book) => book.genero).filter(Boolean))];
    const authors = [...new Set(books.map((book) => book.autor).filter(Boolean))];

    return (
        <div className="page page--dashboard">
            <section className="welcome-banner">
                <div className="welcome-banner__content"><span className="eyebrow eyebrow--light"><Sparkles size={14} /> TU PEQUEÑO UNIVERSO</span><h1>Hola, {firstName}<span className="welcome-wave">✳</span></h1><p>Cada gran viaje empieza con una página.<br />¿Qué te gustaría leer hoy?</p><Link to="/libros" className="button button--cream">Ir a mi colección <ArrowRight size={16} /></Link></div>
                <div className="welcome-art" aria-hidden="true"><div className="welcome-art__sun" /><div className="welcome-art__ring welcome-art__ring--one" /><div className="welcome-art__ring welcome-art__ring--two" /><div className="welcome-art__book"><BookOpen size={54} strokeWidth={1.15} /></div><span className="welcome-art__spark welcome-art__spark--a">✳</span><span className="welcome-art__spark welcome-art__spark--b">✦</span><span className="welcome-art__caption">LAS HISTORIAS VIVEN AQUÍ</span></div>
            </section>

            <div className="section-heading section-heading--dashboard"><div><span className="eyebrow">A TU RITMO</span><h2>Tu estante, en un vistazo</h2></div><Link to="/perfil" className="text-link">Ver mi perfil <ArrowRight size={15} /></Link></div>
            <section className="stat-grid" aria-label="Resumen de tu biblioteca">
                <article className="stat-card"><span className="stat-card__icon stat-card__icon--lavender"><BookOpen size={19} /></span><span className="stat-card__label">LIBROS EN TU ESTANTE</span><strong>{loading ? '—' : books.length}</strong><span className="stat-card__note">historias que son tuyas</span><BookOpen className="stat-card__watermark" size={68} /></article>
                <article className="stat-card"><span className="stat-card__icon stat-card__icon--peach"><Compass size={19} /></span><span className="stat-card__label">GÉNEROS EXPLORADOS</span><strong>{loading ? '—' : genres.length}</strong><span className="stat-card__note">universos por descubrir</span><Compass className="stat-card__watermark" size={70} /></article>
                <article className="stat-card"><span className="stat-card__icon stat-card__icon--mint"><BookHeart size={19} /></span><span className="stat-card__label">AUTORES ENCONTRADOS</span><strong>{loading ? '—' : authors.length}</strong><span className="stat-card__note">voces en tu biblioteca</span><TrendingUp className="stat-card__watermark" size={70} /></article>
            </section>

            <section className="recent-section">
                <div className="section-heading"><div><span className="eyebrow">RECIÉN LLEGADOS</span><h2>Los últimos en llegar</h2></div><Link to="/libros" className="text-link">Ver colección completa <ArrowRight size={15} /></Link></div>
                {error && <div className="inline-alert" role="alert">{error}</div>}
                {loading ? <div className="loading-card"><span className="loader" /> Cargando tu biblioteca…</div> : books.length ? <div className="recent-books">{books.slice(0, 4).map((book, index) => <Link className="recent-book" to="/libros" key={getBookId(book) || index}><span className={`mini-cover ${covers[index % covers.length]}`}><BookOpen size={24} /></span><span className="recent-book__meta"><strong>{book.titulo}</strong><small>{book.autor}</small></span><ArrowRight className="recent-book__arrow" size={16} /></Link>)}</div> : <div className="empty-card"><div className="empty-card__icon"><BookOpen size={25} /></div><div><h3>Tu estante empieza con una historia</h3><p>Añade ese libro que siempre recomiendas o el que tienes en tu mesita.</p></div><Link className="button button--primary" to="/libros"><Plus size={16} /> Añadir mi primer libro</Link></div>}
            </section>

            <section className="reading-note"><span className="reading-note__icon"><Sparkles size={19} /></span><div><span className="eyebrow">UNA IDEA PARA HOY</span><p>«No necesitas terminar todos los libros que empiezas; solo encontrar el que te haga querer seguir leyendo.»</p></div><span className="reading-note__mark">✳</span></section>
        </div>
    );
}
