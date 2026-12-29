import { useState, useEffect } from 'react';

import {
  useParams,
  useNavigate,
  Link
} from 'react-router-dom';

import {
  getBookById
} from '../services/bookService';

export default function EditBookPage({ onUpdate }) {

  // 1. Recuperer l'identifiant dans l'URL
  const { id } = useParams();

  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [price, setPrice] = useState('');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  // 2. et 3. Recuperer le livre et remplir le formulaire
  useEffect(() => {

    const controller = new AbortController();

    async function loadBook() {

      try {

        setLoading(true);
        setError(null);

        const book = await getBookById(
          id,
          controller.signal
        );

        if (!controller.signal.aborted) {
          setTitle(book.title);
          setAuthor(book.author);
          setPrice(String(book.price));
        }

      } catch (error) {

        if (!controller.signal.aborted) {

          if (error.response?.status === 404) {
            setError('Livre introuvable.');
          } else {
            setError('Impossible de charger le livre.');
          }

        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }
    }

    loadBook();

    return () => controller.abort();

  }, [id]);

  // 5. et 6. Envoyer la modification puis revenir au catalogue
  async function handleSubmit(event) {

    event.preventDefault();

    if (
      title.trim() === '' ||
      author.trim() === '' ||
      !Number.isFinite(Number(price)) ||
      Number(price) <= 0
    ) {
      setError('Informations invalides.');
      return;
    }

    const book = {
      title: title.trim(),
      author: author.trim(),
      price: Number(price)
    };

    try {

      setSaving(true);
      setError(null);

      await onUpdate(id, book);

      navigate('/books');

    } catch (error) {

      setError(
        'Impossible de modifier le livre.'
      );

    } finally {

      setSaving(false);

    }
  }

  if (loading) {
    return <p className="loading">Chargement...</p>;
  }

  if (error && title === '') {
    return (
      <div>
        <p className="error">{error}</p>
        <Link to="/books">Retour</Link>
      </div>
    );
  }

  // 4. Formulaire de modification
  return (

    <form
      className="book-form"
      onSubmit={handleSubmit}
    >

      <h2>Modifier le livre</h2>

      <label htmlFor="title">Titre</label>

      <input
        id="title"
        type="text"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
      />

      <label htmlFor="author">Auteur</label>

      <input
        id="author"
        type="text"
        value={author}
        onChange={e => setAuthor(e.target.value)}
        required
      />

      <label htmlFor="price">Prix</label>

      <input
        id="price"
        type="number"
        value={price}
        onChange={e => setPrice(e.target.value)}
        min="0.01"
        step="0.01"
        required
      />

      {error && (
        <p className="error">{error}</p>
      )}

      <button
        type="submit"
        disabled={saving}
      >
        {saving ? 'Enregistrement...' : 'Enregistrer'}
      </button>

      <Link to="/books">
        Annuler
      </Link>

    </form>

  );
}
