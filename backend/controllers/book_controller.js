import Book from '../models/Book.js';

// Récupérer tous les livres (avec le nom de leur catégorie)
export async function getAllBooks(req, resp) {
    try {
        const books = await Book.find().populate("category");
        resp.json(books);
    } catch (error) {
        resp.status(500).json({
            message: "Erreur interne du serveur"
        });
    }
}

// Récupérer un livre par son identifiant
export async function getBookById(req, resp) {
    try {
        const id = req.params.id;
        const book = await Book.findById(id).populate("category");

        if (!book) {
            return resp.status(404).json({
                message: "Livre introuvable"
            });
        }

        resp.json(book);
    } catch (error) {
        resp.status(400).json({
            message: "Identifiant invalide"
        });
    }
}

// Ajouter un livre
export async function addBook(req, resp) {
    try {
        const book = await Book.create(req.body);

        resp.status(201).json(book);
    } catch (error) {
        if (error.name === "ValidationError" || error.name === "CastError") {
            return resp.status(400).json({
                message: error.message
            });
        }
        resp.status(500).json({
            message: "Erreur interne du serveur"
        });
    }
}

// Supprimer un livre
export async function deleteBook(req, resp) {
    try {
        const id = req.params.id;
        const book = await Book.findByIdAndDelete(id);

        // findByIdAndDelete renvoie null si aucun livre n'avait cet id
        if (!book) {
            return resp.status(404).json({
                message: "Livre introuvable"
            });
        }

        resp.json({
            message: "Livre supprimé avec succès"
        });
    } catch (error) {
        resp.status(400).json({
            message: "Identifiant invalide"
        });
    }
}

// Modifier un livre
export async function updateBook(req, resp) {
    try {
        const id = req.params.id;
        const data = req.body;
        const book = await Book.findByIdAndUpdate(
            id,
            data,
            { new: true, runValidators: true }
        );

        if (!book) {
            return resp.status(404).json({
                message: "Livre introuvable"
            });
        }

        resp.json(book);
    } catch (error) {
        if (error.name === "ValidationError") {
            return resp.status(400).json({
                message: error.message
            });
        }
        resp.status(400).json({
            message: "Identifiant invalide"
        });
    }
}