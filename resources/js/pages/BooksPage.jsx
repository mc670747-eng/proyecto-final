import { useMemo, useState } from 'react';
import { BookOpen, Check, Edit3, LibraryBig, Plus, Search, Trash2, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { getSpanishErrorMessage } from '../api/errorMessages';
import { getBookId } from '../api/client';
import BookModal from '../components/BookModal';
import { useToast } from '../contexts/ToastContext';
import { useBooks } from '../hooks/useBooks';

const covers = ['cover--rose', 'cover--blue', 'cover--green', 'cover--gold', 'cover--lilac', 'cover--navy'];

export default function BooksPage() {
    const [searchParams] = useSearchParams();
    const { books, loading, error, refresh, save, remove } = useBooks();
    const notify = useToast();
    const [query, setQuery] = useState(() => searchParams.get('autor') || '');
    const [activeGenre, setActiveGenre] = useState(() => searchParams.get('genero') || 'Todos');
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [deleting, setDeleting] = useState(null);
    const genres = useMemo(() => ['Todos', ...new Set(books.map((book) => book.genero).filter(Boolean).sort())], [books]);
    const filtered = useMemo(() => books.filter((book) => {
        const matchesText = `${book.titulo} ${book.autor} ${book.genero || ''}`.toLocaleLowerCase().includes(query.toLocaleLowerCase());
        return matchesText && (activeGenre === 'Todos' || book.genero === activeGenre);
    }), [books, query, activeGenre]);

    function openCreate() { setEditing(null); setModalOpen(true); }
    function openEdit(book) { setEditing(book); setModalOpen(true); }

    async function saveBook(book) {
        await save(book, editing ? getBookId(editing) : null);
        setModalOpen(false);
        setEditing(null);
    }

    async function confirmDelete() {
        try {
            await remove(deleting);
            setDeleting(null);
        } catch (deleteError) {
            notify(getSpanishErrorMessage(deleteError), 'error');
        }
    }

    return (
        <div className="page">
            <section className="page-intro page-intro--books"><div className="page-intro__icon"><LibraryBig size={23} /></div><div><span className="eyebrow">LAS HISTORIAS QUE TE ACOMPAÑAN</span><h1>Tu colección personal</h1><p>Un rincón para guardar cada libro que ha sido parte de ti.</p></div><button className="button button--primary page-intro__action" onClick={openCreate}><Plus size={17} /> Añadir libro</button></section>

            <section className="library-toolbar"><div className="genre-tabs" role="group" aria-label="Filtrar por género">{genres.map((genre) => <button key={genre} onClick={() => setActiveGenre(genre)} className={`genre-tab${activeGenre === genre ? ' genre-tab--active' : ''}`}>{genre}</button>)}</div><label className="search-field"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar título, autor…" aria-label="Buscar libros" />{query && <button className="icon-button" onClick={() => setQuery('')} aria-label="Limpiar búsqueda"><X size={15} /></button>}</label></section>

            <div className="collection-caption"><span><strong>{filtered.length}</strong> {filtered.length === 1 ? 'libro' : 'libros'} {query || activeGenre !== 'Todos' ? 'encontrados' : 'en tu estante'}</span><button className="subtle-button" onClick={refresh}><Check size={14} /> Datos sincronizados</button></div>
            {error && <div className="inline-alert" role="alert">{error}<button className="text-link" onClick={refresh}>Reintentar</button></div>}
            {loading ? <div className="loading-card"><span className="loader" /> Abriendo tu biblioteca…</div> : filtered.length ? <section className="book-grid" aria-label="Colección de libros">{filtered.map((book, index) => <article className="book-card" key={getBookId(book) || index}><div className={`book-cover ${covers[index % covers.length]}`}><span className="book-cover__top">NIMBO · EDICIÓN PERSONAL</span><BookOpen className="book-cover__glyph" size={37} strokeWidth={1.2} /><strong>{book.titulo}</strong><span className="book-cover__rule" /><span className="book-cover__author">{book.autor}</span><span className="book-cover__spine" /></div><div className="book-card__body"><div className="book-card__title"><h3 title={book.titulo}>{book.titulo}</h3><span className="book-card__year">{book.anio_publicacion || '—'}</span></div><p>{book.autor}</p><div className="book-card__bottom"><span className="genre-pill">{book.genero || 'Sin género'}</span><div className="book-card__actions"><button className="icon-button" onClick={() => openEdit(book)} aria-label={`Editar ${book.titulo}`}><Edit3 size={15} /></button><button className="icon-button icon-button--danger" onClick={() => setDeleting(book)} aria-label={`Eliminar ${book.titulo}`}><Trash2 size={15} /></button></div></div></div></article>)}</section> : <section className="empty-card empty-card--center"><div className="empty-card__icon"><BookOpen size={25} /></div><h3>{query || activeGenre !== 'Todos' ? 'No encontramos ese libro' : 'Todavía no hay libros en tu estante'}</h3><p>{query || activeGenre !== 'Todos' ? 'Prueba con otro título, autor o género.' : 'Añade uno y empieza a crear tu biblioteca personal.'}</p>{query || activeGenre !== 'Todos' ? <button className="button button--soft" onClick={() => { setQuery(''); setActiveGenre('Todos'); }}>Limpiar filtros</button> : <button className="button button--primary" onClick={openCreate}><Plus size={16} /> Añadir mi primer libro</button>}</section>}

            <BookModal open={modalOpen} book={editing} onClose={() => { setModalOpen(false); setEditing(null); }} onSave={saveBook} />
            {deleting && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setDeleting(null)}><section className="confirm-card" role="alertdialog" aria-modal="true" aria-labelledby="delete-title"><span className="confirm-card__icon"><Trash2 size={21} /></span><span className="eyebrow">UNA DECISIÓN PEQUEÑA</span><h2 id="delete-title">¿Quitar este libro?</h2><p><strong>{deleting.titulo}</strong> dejará de estar en tu colección. Esta acción no se puede deshacer.</p><div className="confirm-card__actions"><button className="button button--soft" onClick={() => setDeleting(null)}>Conservar libro</button><button className="button button--danger" onClick={confirmDelete}><Trash2 size={15} /> Sí, quitarlo</button></div></section></div>}
        </div>
    );
}
