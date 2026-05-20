const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

module.exports = {
  async register(req, res) {
    try {
      const { nome, email, senha, setor } = req.body;
      const hash = await bcrypt.hash(senha, 10);
      const usuario = await Usuario.create({ nome, email, senha: hash, setor });
      res.status(201).json({ id: usuario.id, nome: usuario.nome, email: usuario.email });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async login(req, res) {
    try {
      const { email, senha } = req.body;
      const usuario = await Usuario.findOne({ where: { email } });
      if (!usuario) return res.status(401).json({ error: 'Credenciais inválidas' });
      const valido = await bcrypt.compare(senha, usuario.senha);
      if (!valido) return res.status(401).json({ error: 'Credenciais inválidas' });
      const token = jwt.sign(
        { id: usuario.id, perfil: usuario.perfil },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );
      res.json({ token, usuario: { id: usuario.id, nome: usuario.nome, perfil: usuario.perfil } });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};
