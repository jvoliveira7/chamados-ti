require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./config/database');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/chamados', require('./routes/chamados.routes'));

db.authenticate()
  .then(() => console.log('Banco de dados conectado.'))
  .catch(err => console.error('Erro ao conectar ao banco:', err));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
