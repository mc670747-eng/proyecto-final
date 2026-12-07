import { useMemo, useState } from 'react';
import { ArrowDownAZ, ArrowRight, BookOpen, Search, UsersRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useBooks } from '../hooks/useBooks';

const portraits = ['portrait--lilac', 'portrait--peach', 'portrait--mint', 'portrait--blue', 'portrait--rose', 'portrait--gold'];

export default function AuthorsPage() {
    const { books, loading, error } = useBooks();
    const [query, setQuery] = useState('');
    const authors = useMemo(() => {
        const totals = books.reduce((result, book) => {
            const name = book.autor?.trim();
            if (name) result[name] = (result[name] || 0) + 1;
            return result;
        }, {});
        return Object.entries(totals).sort(([first], [second]) => first.localeCompare(second, 'es'))
            .filter(([name]) => name.toLocaleLowerCase().includes(query.toLocaleLowerCase()));
    }, [books, query]);

    return (
        <div className="page">
            <section className="page-intro"><div className="page-intro__icon page-intro__icon--mint"><UsersRound size={23} /></div><div><span className="eyebrow">LAS VOCES DETRÁS DE LAS PÁGINAS</span><h1>Autores que te acompañan</h1><p>Un mapa de las plumas que ya encontraron un lugar en tu estante.</p></div></section>
            <section className="authors-toolbar"><span><strong>{loading ? '—' : authors.length}</strong> {authors.length === 1 ? 'autor' : 'autores'} en tu biblioteca</span><label className="search-field"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar por nombre…" aria-label="Buscar autores" /><ArrowDownAZ size={18} className="search-field__end" /></label></section>
            {error && <div className="inline-alert" role="alert">{error}</div>}
            {loading ? <div className="loading-card"><span className="loader" /> Buscando las voces de tu biblioteca…</div> : authors.length ? <section className="authors-grid">{authors.map(([name, count], index) => {
                const initials = name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toLocaleUpperCase();
                return <Link to={`/libros?autor=${encodeURIComponent(name)}`} key={name} className="author-card"><div className={`author-portrait ${portraits[index % portraits.length]}`}><span>{initials}</span><i>✳</i></div><div className="author-card__info"><span className="eyebrow">EN TU ESTANTE</span><h2>{name}</h2><p><BookOpen size={14} /> {count} {count === 1 ? 'libro' : 'libros'}</p></div><span className="author-card__arrow"><ArrowRight size={17} /></span></Link>;
            })}</section> : <section className="empty-card empty-card--center"><div className="empty-card__icon"><UsersRound size={25} /></div><h3>{query ? 'No encontramos ese nombre' : 'Las voces aparecen con tus libros'}</h3><p>{query ? 'Intenta con otra búsqueda.' : 'Añade libros a tu estante y descubre aquí los autores que te inspiran.'}</p>{query ? <button className="button button--soft" onClick={() => setQuery('')}>Limpiar búsqueda</button> : <Link className="button button--primary" to="/libros">Añadir un libro <ArrowRight size={16} /></Link>}</section>}
        </div>
    );
}
