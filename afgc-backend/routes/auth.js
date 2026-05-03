const express = require('express');
const router = express.Router();
const db = require('../db/connection');

router.post('/login', (req, res) => {
  const { email, password } = req.body;

  db.query(
    'SELECT * FROM users WHERE email = ? AND password = ?',
    [email, password],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });

      if (results.length === 0) {
        return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
      }

      const user = results[0];
      res.json({
        message: 'Connexion réussie',
        user: {
          id: user.id,
          nom: user.nom,
          email: user.email,
          role: user.role,
          is_first_login: user.is_first_login
        }
      });
    }
  );
});

router.put('/first-login/:userId', (req, res) => {
  db.query(
    'UPDATE users SET is_first_login = FALSE WHERE id = ?',
    [req.params.userId],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'is_first_login mis à jour ✅' });
    }
  );
});

module.exports = router;