const express = require('express');
const cors = require('cors');
require('dotenv').config();

const guidesRouter = require('./routes/guides');
const progressRouter = require('./routes/progress');
const authRouter = require('./routes/auth');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.use('/api/guides', guidesRouter);
app.use('/api/progress', progressRouter);
app.use('/api/auth', authRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});