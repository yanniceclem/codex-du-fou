// Imports
const express = require('express');
const cors    = require('cors');
require('dotenv').config();

// On crée l'application Express
const app = express();

// -- MIDDLEWARES --
// Un middleware est une fonction qui s'exécute sur chaque requête
// avant d'arriver à la route. Comme les middlewares Laravel.

// Permet à Express de lire le JSON dans le body des requêtes
app.use(express.json());

// Autorise le front-end (autre port) à appeler notre API
app.use(cors());

// -- ROUTES --
// On importe les routes des livres (on les crée juste après)
const livresRoutes = require('./routes/livres');

// Toutes les routes de livres seront préfixées par /api/livres
app.use('/api/livres', livresRoutes);

// -- DÉMARRAGE DU SERVEUR --
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});