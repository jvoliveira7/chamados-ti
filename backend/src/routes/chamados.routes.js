const router = require('express').Router();
const ChamadosController = require('../controllers/chamados.controller');

router.get('/', ChamadosController.listar);
router.post('/', ChamadosController.criar);
router.get('/:id', ChamadosController.buscarPorId);
router.put('/:id/status', ChamadosController.atualizarStatus);

module.exports = router;
