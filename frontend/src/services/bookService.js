import api from './api';

// Recuperer tous les livres
export async function getBooks(signal) {

  const response = await api.get(
    '/books',
    { signal }
  );

  return response.data;
}

// Recuperer un livre par son identifiant
export async function getBookById(id, signal) {

  const response = await api.get(
    `/books/${id}`,
    { signal }
  );

  return response.data;
}

// Ajouter un livre
export async function createBook(book) {

  const response = await api.post(
    '/books',
    book
  );

  return response.data;
}

// Supprimer un livre
export async function deleteBookById(id) {

  await api.delete(`/books/${id}`);

}

// Modifier un livre
export async function updateBook(id, book) {

  const response = await api.put(
    `/books/${id}`,
    book
  );

  return response.data;
}
