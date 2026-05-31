// On importe le package 'pg' qu'on a installé avec npm
// Pool gère un ensemble de connexions réutilisables à la base de données
// (plus efficace qu'ouvrir/fermer une connexion à chaque requête)
const { Pool } = require('pg');

// On importe dotenv pour lire les variables du fichier .env
require('dotenv').config();

// On crée le pool avec les infos de connexion
const pool = new Pool({
  host:     process.env.DB_HOST,
  port:     process.env.DB_PORT,
  database: process.env.DB_NAME,
  user:     process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

// On teste la connexion au démarrage
pool.connect((err, client, release) => {
  if (err) {
    console.error('❌ Erreur de connexion à PostgreSQL :', err.message);
  } else {
    console.log('✅ Connecté à PostgreSQL');
    release(); // on libère le client une fois le test terminé
  }
});

// On exporte le pool pour pouvoir l'utiliser dans d'autres fichiers
module.exports = pool;