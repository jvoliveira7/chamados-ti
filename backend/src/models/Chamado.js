const { DataTypes } = require('sequelize');
const db = require('../config/database');
const Usuario = require('./Usuario');

const Chamado = db.define('Chamado', {
  titulo: { type: DataTypes.STRING, allowNull: false },
  descricao: { type: DataTypes.TEXT, allowNull: false },
  categoria: {
    type: DataTypes.ENUM('hardware', 'software', 'rede', 'acesso', 'outro'),
    allowNull: false,
  },
  prioridade: {
    type: DataTypes.ENUM('baixa', 'media', 'alta'),
    defaultValue: 'media',
  },
  status: {
    type: DataTypes.ENUM('aberto', 'em_atendimento', 'resolvido', 'fechado'),
    defaultValue: 'aberto',
  },
  localizacao: { type: DataTypes.STRING, allowNull: true },
}, { tableName: 'chamados' });

Chamado.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'solicitante' });
Usuario.hasMany(Chamado, { foreignKey: 'usuarioId' });

module.exports = Chamado;
