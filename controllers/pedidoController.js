const PedidosModel = require("../models/pedidosModel");
const SelecaoModel = require("../models/selecaoModel");


class PedidoController {

    async realizarPedidosView(req, res) {
        const result = new SelecaoModel();
        let listaPao = await result.listarPao();
        let listaQue = await result.listarQue();
        let listaHam = await result.listarHam();
        let listaAco = await result.listarAco();
        
        res.render('Pedido/rPedido', { layout: false, listaPao: listaPao, listaQue: listaQue, listaHam: listaHam, listaAco: listaAco });
    }

    async realizarPedidos(req, res) {
        let { nome, endereco, selPao, selQue, selHam, selAco } = req.body;

        if (nome && endereco && selPao && selQue && selHam && selAco) {
            const result = new PedidosModel(0, nome, endereco, selPao, selQue, selHam, selAco);
            const pedidos = result.cadastrarPedido();

            if (pedidos) { 
                res.send({ok: true, msg: "Pedido Realizado!"});

            } else {
                res.send({ok: false, msg: "ERRO NA VERIFICACAO DE DADOS!"});
            }

        } else {
            res.send({ok: false, msg: "Campos invalidos!"});
        }
    }

    async listagemPedidosView(req, res) {
        let result = new PedidosModel();
        let listaPedidos = await result.listarpedidos();

        res.render('Pedido/listagem', { pedidos: listaPedidos });
    }

    async listagemPedidos(req, res) {
        let msg;
        let ok;

        let id = req.body.id;
        if (id) {
            const result = new PedidosModel();
            const dados = await result.excluirPedido(id);

            if (dados) {
                ok = true;
                msg = "Pedido apagado com sucesso!";
            } else {
                ok = false;
                msg = "Erro ao enviar sql ao banco!";
            }
        } else {
            ok = false;
            msg = "Erro ao encontrar o ID";
        }
        res.send({ok: ok, msg: msg});
    }
}

module.exports = PedidoController;