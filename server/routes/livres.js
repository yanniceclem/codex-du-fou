const express    = require('express');
const router     = express.Router();
const controller = require('../controllers/livresController');

// GET    /api/livres       → récupérer tous les livres
router.get('/',     controller.getAll);

// GET    /api/livres/:id   → récupérer un livre par son id
router.get('/:id',  controller.getOne);

// POST   /api/livres       → créer un nouveau livre
router.post('/',    controller.create);

// PUT    /api/livres/:id   → modifier un livre
router.put('/:id',  controller.update);

// DELETE /api/livres/:id   → supprimer un livre
router.delete('/:id', controller.destroy);

module.exports = router;