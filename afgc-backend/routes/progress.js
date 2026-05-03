const express = require('express');
const router = express.Router();
const db = require('../db/connection');

// Récupérer la progression d'un utilisateur
router.get('/:userId', (req, res) => {
  db.query(
    'SELECT * FROM user_progress WHERE user_id = ?',
    [req.params.userId],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    }
  );
});

// Sauvegarder la progression
router.post('/', (req, res) => {
  const { user_id, guide_id, completed } = req.body;
  db.query(
    'INSERT INTO user_progress (user_id, guide_id, completed) VALUES (?, ?, ?)',
    [user_id, guide_id, completed],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: '✅ Progression sauvegardée !', id: results.insertId });
    }
  );
});

module.exports = router;