import { useState, useEffect } from 'react';

import { Routes, Route } from 'react-router-dom';

import {
  getBooks,
  createBook,
  deleteBookById,
  updateBook
} from './services/bookService';

import Navbar from './components/Navbar';

import HomePage from './pages/HomePage';
import BooksPage from './pages/BooksPage';
import BookDetailsPage from './pages/BookDetailsPage';
import EditBookPage from './pages/EditBookPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import ErrorPage from './pages/ErrorPage';

import './App.css';

function App() {

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    const controller = new AbortController();

    async function loadBooks() {

      try {

        setLoading(true);
        setError(null);

        const data = await getBooks(
          controller.signal
        );

        if (!controller.signal.aborted) {
          setBooks(data);
        }

      } catch (error) {

        if (!controller.signal.aborted) {
          setError(
            'Impossible de charger les livres.'
          );
          console.error(error);
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }
    }

    loadBooks();

    return () => controller.abort();

  }, []);

  // Ajouter un livre dans MongoDB puis dans l'etat
  async function addBook(book) {

    const savedBook = await createBook(book);

    setBooks(previousBooks => [
      ...previousBooks,
      savedBook
    ]);
  }

  // Supprimer un livre dans MongoDB puis dans l'etat
  async function deleteBook(id) {

    await deleteBookById(id);

    setBooks(previousBooks =>
      previousBooks.filter(
        book => book._id !== id
      )
    );
  }

  // Modifier un livre dans MongoDB puis dans l'etat
  // (en cas d'erreur, l'await la propage a EditBookPage)
  async function editBook(id, book) {

    const updatedBook = await updateBook(id, book);

    setBooks(previousBooks =>
      previousBooks.map(item =>
        item._id === id ? updatedBook : item
      )
    );
  }

  return (

    <>

      <Navbar />

      <main className="container">

        <Routes>

          <Route
            path="/"
            element={
              <HomePage
                totalBooks={
                  loading || error
                    ? '--'
                    : books.length
                }
              />
            }
          />

          <Route
            path="/books"
            element={

              loading ? (

                <p className="loading">
                  Chargement des livres...
                </p>

              ) : error ? (

                <p className="error">
                  {error}
                </p>

              ) : (

                <BooksPage
                  books={books}
                  onAdd={addBook}
                  onDelete={deleteBook}
                />

              )

            }
          />

          <Route
            path="/books/:id"
            element={<BookDetailsPage />}
          />

          <Route
            path="/books/:id/edit"
            element={
              <EditBookPage onUpdate={editBook} />
            }
          />

          <Route
            path="/login"
            element={<LoginPage />}
          />

          <Route
            path="/contact"
            element={<ContactPage />}
          />

          <Route
            path="*"
            element={<ErrorPage />}
          />

        </Routes>

      </main>

    </>

  );
}

export default App;
