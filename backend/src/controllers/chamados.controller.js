const Chamado = require('../models/Chamado');

module.exports = {
  async listar(req, res) {
    try {
      const chamados = await Chamado.findAll({ include: ['solicitante'] });
      res.json(chamados);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async criar(req, res) {
    try {
      const chamado = await Chamado.create(req.body);
      res.status(201).json(chamado);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async buscarPorId(req, res) {
    try {
      const chamado = await Chamado.findByPk(req.params.id, { include: ['solicitante'] });
      if (!chamado) return res.status(404).json({ error: 'Chamado não encontrado' });
      res.json(chamado);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async atualizarStatus(req, res) {
    try {
      const chamado = await Chamado.findByPk(req.params.id);
      if (!chamado) return res.status(404).json({ error: 'Chamado não encontrado' });
      await chamado.update({ status: req.body.status });
      res.json(chamado);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
};
