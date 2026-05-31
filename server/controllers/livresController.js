// On importe la connexion à la base de données
const pool = require('../db');

// GET /api/livres — récupérer tous les livres
const getAll = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM livres ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
};

// GET /api/livres/:id — récupérer un livre
const getOne = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM livres WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ erreur: 'Livre non trouvé' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
};

// POST /api/livres — créer un livre
const create = async (req, res) => {
  try {
    const { titre, auteur, genre, pages, statut, note, avis } = req.body;
    const result = await pool.query(
      `INSERT INTO livres (titre, auteur, genre, pages, statut, note, avis)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [titre, auteur, genre, pages, statut || 'a-lire', note, avis]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
};

// PUT /api/livres/:id — modifier un livre
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { titre, auteur, genre, pages, statut, note, avis } = req.body;
    const result = await pool.query(
      `UPDATE livres
       SET titre=$1, auteur=$2, genre=$3, pages=$4, statut=$5, note=$6, avis=$7
       WHERE id=$8
       RETURNING *`,
      [titre, auteur, genre, pages, statut, note, avis, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ erreur: 'Livre non trouvé' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
};

// DELETE /api/livres/:id — supprimer un livre
const destroy = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM livres WHERE id = $1', [id]);
    res.json({ message: 'Livre supprimé' });
  } catch (err) {
    res.status(500).json({ erreur: err.message });
  }
};

module.exports = { getAll, getOne, create, update, destroy };