import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Compass, Feather, Flame, Heart, MoonStar, Sparkles } from 'lucide-react';
import { useBooks } from '../hooks/useBooks';

const colorSets = ['genre-card--violet', 'genre-card--peach', 'genre-card--blue', 'genre-card--green', 'genre-card--rose', 'genre-card--gold'];
const icons = [Sparkles, Heart, MoonStar, Feather, Flame, BookOpen];

export default function GenresPage() {
    const { books, loading, error } = useBooks();
    const groups = [...new Set(books.map((book) => book.genero).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es'));

    return (
        <div className="page">
            <section className="page-intro"><div className="page-intro__icon page-intro__icon--peach"><Compass size={23} /></div><div><span className="eyebrow">MUCHOS MUNDOS, UN SOLO ESTANTE</span><h1>Explora tus géneros</h1><p>Vuelve a ese tipo de historias que siempre te hacen sentir en casa.</p></div></section>
            <div className="collection-caption"><span><strong>{loading ? '—' : groups.length}</strong> {groups.length === 1 ? 'género' : 'géneros'} en tu biblioteca</span><span className="subtle-button"><BookOpen size={14} /> Descubiertos por ti</span></div>
            {error && <div className="inline-alert" role="alert">{error}</div>}
            {loading ? <div className="loading-card"><span className="loader" /> Descubriendo tus géneros…</div> : groups.length ? <section className="genre-grid">{groups.map((genre, index) => {
                const Icon = icons[index % icons.length];
                const matching = books.filter((book) => book.genero === genre);
                return <Link key={genre} to={`/libros?genero=${encodeURIComponent(genre)}`} className={`genre-card ${colorSets[index % colorSets.length]}`}><span className="genre-card__number">COLECCIÓN Nº {String(index + 1).padStart(2, '0')}</span><span className="genre-card__icon"><Icon size={24} strokeWidth={1.65} /></span><h2>{genre}</h2><p>{matching.length} {matching.length === 1 ? 'historia' : 'historias'} guardadas</p><span className="genre-card__footer">Explorar colección <ArrowRight size={16} /></span><span className="genre-card__watermark"><Icon size={104} strokeWidth={0.75} /></span></Link>;
            })}</section> : <section className="empty-card empty-card--center"><div className="empty-card__icon"><Compass size={25} /></div><h3>Los géneros aparecen con tus libros</h3><p>Cuando añadas lecturas a tu colección, podrás volver aquí para explorar cada universo.</p><Link className="button button--primary" to="/libros">Ver mi colección <ArrowRight size={16} /></Link></section>}
            <section className="reading-note reading-note--small"><span className="reading-note__icon"><Sparkles size={19} /></span><div><span className="eyebrow">NO HAY PRISA</span><p>A veces el género favorito es simplemente el libro que no puedes dejar de leer.</p></div></section>
        </div>
    );
}
