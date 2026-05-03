const express = require('express');
const router = express.Router();
const db = require('../db/connection');

// Récupérer tous les guides
router.get('/', (req, res) => {
  db.query('SELECT * FROM guides', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// Récupérer les étapes d'un guide
router.get('/:id/steps', (req, res) => {
  db.query(
    'SELECT * FROM guide_steps WHERE guide_id = ? ORDER BY step_order',
    [req.params.id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    }
  );
});

// Ajouter un guide
router.post('/', (req, res) => {
  const { title, page_target, is_onboarding } = req.body;
  db.query(
    'INSERT INTO guides (title, page_target, is_onboarding) VALUES (?, ?, ?)',
    [title, page_target, is_onboarding || false],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: '✅ Guide ajouté !', id: results.insertId });
    }
  );
});

// Supprimer un guide
router.delete('/:id', (req, res) => {
  db.query(
    'DELETE FROM guides WHERE id = ?',
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: '✅ Guide supprimé !' });
    }
  );
});

module.exports = router;