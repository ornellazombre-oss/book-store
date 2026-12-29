import Category from "../models/Category.js";

// Récupérer toutes les catégories
export async function getAllCategory(req, resp) {
    try {
        const categories = await Category.find();
        resp.json(categories);
    } catch (error) {
        resp.status(500).json({
            message: "Erreur interne du serveur"
        });
    }
}

// Récupérer une catégorie par son identifiant
export async function getCategoryById(req, resp) {
    try {
        const id = req.params.id;
        const category = await Category.findById(id);

        if (!category) {
            return resp.status(404).json({
                message: "Catégorie introuvable"
            });
        }

        resp.json(category);
    } catch (error) {
        resp.status(400).json({
            message: "Identifiant invalide"
        });
    }
}

// Ajouter une catégorie
export async function addCategory(req, resp) {
    try {
        const category = await Category.create(req.body);

        resp.status(201).json(category);
    } catch (error) {
        if (error.name === "ValidationError") {
            return resp.status(400).json({
                message: error.message
            });
        }
        resp.status(500).json({
            message: "Erreur interne du serveur"
        });
    }
}

// Supprimer une catégorie
export async function deleteCategory(req, resp) {
    try {
        const id = req.params.id;
        const category = await Category.findByIdAndDelete(id);

        if (!category) {
            return resp.status(404).json({
                message: "Catégorie introuvable"
            });
        }

        resp.json({
            message: "Catégorie supprimée avec succès"
        });
    } catch (error) {
        resp.status(400).json({
            message: "Identifiant invalide"
        });
    }
}

// Modifier une catégorie
export async function updateCategory(req, resp) {
    try {
        const id = req.params.id;
        const data = req.body;
        const category = await Category.findByIdAndUpdate(
            id,
            data,
            { new: true, runValidators: true }
        );

        if (!category) {
            return resp.status(404).json({
                message: "Catégorie introuvable"
            });
        }

        resp.json(category);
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