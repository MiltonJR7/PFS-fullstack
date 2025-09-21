const express = require('express');
const PedidoController = require('../controllers/pedidoController');

const router = express.Router();

let ctrl = new PedidoController();
router.get('/', ctrl.listagemPedidosView);
router.post('/', ctrl.listagemPedidos);

router.get('/rPedido', ctrl.realizarPedidosView);
router.post('/rPedido', ctrl.realizarPedidos);

module.exports = router;