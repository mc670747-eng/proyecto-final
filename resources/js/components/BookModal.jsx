import { useEffect, useState } from 'react';
import { BookOpen, X } from 'lucide-react';

const emptyBook = { titulo: '', autor: '', genero: '', anio_publicacion: '' };

export default function BookModal({ open, onClose, onSave, book }) {
    const [form, setForm] = useState(emptyBook);
    const [errors, setErrors] = useState({});
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        setForm(book ? { ...emptyBook, ...book, anio_publicacion: book.anio_publicacion || '' } : emptyBook);
        setErrors({});
    }, [book, open]);

    if (!open) return null;

    function update(event) {
        setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
        setErrors((current) => ({ ...current, [event.target.name]: undefined }));
    }

    async function submit(event) {
        event.preventDefault();
        setSaving(true);
        setErrors({});
        try {
            await onSave({
                ...form,
                genero: form.genero.trim() || null,
                anio_publicacion: form.anio_publicacion ? Number(form.anio_publicacion) : null,
            });
        } catch (error) {
            setErrors(error.errors || { titulo: [error.message] });
        } finally {
            setSaving(false);
        }
    }

    const errorFor = (name) => errors[name]?.[0];

    return (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
            <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="book-modal-title">
                <header className="modal-card__header"><span className="modal-card__icon"><BookOpen size={19} /></span><div><span className="eyebrow">TU BIBLIOTECA PERSONAL</span><h2 id="book-modal-title">{book ? 'Editar libro' : 'Añadir un libro'}</h2></div><button className="icon-button" type="button" onClick={onClose} aria-label="Cerrar ventana"><X size={20} /></button></header>
                <form onSubmit={submit} className="modal-form">
                    <label className="field"><span>Título del libro <b>*</b></span><input className={`plain-input${errorFor('titulo') ? ' plain-input--error' : ''}`} name="titulo" value={form.titulo} onChange={update} placeholder="El nombre de la historia" required maxLength={255} autoFocus />{errorFor('titulo') && <small className="field__error">{errorFor('titulo')}</small>}</label>
                    <label className="field"><span>Autor o autora <b>*</b></span><input className={`plain-input${errorFor('autor') ? ' plain-input--error' : ''}`} name="autor" value={form.autor} onChange={update} placeholder="¿Quién escribió este libro?" required maxLength={255} />{errorFor('autor') && <small className="field__error">{errorFor('autor')}</small>}</label>
                    <div className="modal-form__row"><label className="field"><span>Género</span><input className="plain-input" name="genero" value={form.genero || ''} onChange={update} placeholder="Fantasía, novela…" maxLength={255} /></label><label className="field"><span>Año de publicación</span><input className="plain-input" type="number" name="anio_publicacion" value={form.anio_publicacion} onChange={update} placeholder="Ej. 2022" min="1" max={new Date().getFullYear()} />{errorFor('anio_publicacion') && <small className="field__error">{errorFor('anio_publicacion')}</small>}</label></div>
                    <div className="modal-form__footer"><span>Los campos con * son obligatorios</span><button className="button button--primary" type="submit" disabled={saving}>{saving ? 'Guardando…' : book ? 'Guardar cambios' : 'Añadir a mi estante'}</button></div>
                </form>
            </section>
        </div>
    );
}
