const { DataTypes } = require('sequelize');
const db = require('../config/database');

const Usuario = db.define('Usuario', {
  nome: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  senha: { type: DataTypes.STRING, allowNull: false },
  setor: { type: DataTypes.STRING, allowNull: true },
  perfil: {
    type: DataTypes.ENUM('usuario', 'tecnico', 'admin'),
    defaultValue: 'usuario',
  },
}, { tableName: 'usuarios' });

module.exports = Usuario;
