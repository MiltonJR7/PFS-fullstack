
const Database = require("../utils/database");
class PedidosModel {

    #pedID;
    #pedNome;
    #pedEnd;
    #paoID;
    #queID;
    #hamID;
    #acoID;

    get pedID() { return this.#pedID; }
    set pedID(value) { this.#pedID = value; }

    get pedNome() { return this.#pedNome; }
    set pedNome(value) { this.#pedNome = value; }

    get pedEnd() { return this.#pedEnd; }
    set pedEnd(value) { this.#pedEnd = value; }

    get paoID() { return this.#paoID; }
    set paoID(value) { this.#paoID = value; }

    get queID() { return this.#queID; }
    set queID(value) { this.#queID = value; }

    get hamID() { return this.#hamID; }
    set hamID(value) { this.#hamID = value; }

    get acoID() { return this.#acoID; }
    set acoID(value) { this.#acoID = value; }

    constructor(pedID, pedNome, pedEnd, paoID, queID, hamID, acoID) {
        this.#pedID = pedID;
        this.#pedNome = pedNome;
        this.#pedEnd = pedEnd;
        this.#paoID = paoID;
        this.#queID = queID;
        this.hamID =hamID;
        this.#acoID = acoID;
    }

    async cadastrarPedido() {
        const sql = "INSERT INTO TB_PEDIDO (PED_NOME, PED_ENDERECO, PAO_ID, QUE_ID, HAM_ID, ACO_ID) VALUE (?, ?, ?, ?, ?, ?)";
        const dados = [this.#pedNome, this.#pedEnd, this.#paoID, this.#queID, this.#hamID, this.#acoID];
        const banco = new Database();
        const result = await banco.ExecutaComandoNonQuery(sql, dados);
        return result;
    }

    async listarpedidos() {
        const sql = `
            SELECT 
                P.PED_ID,
                P.PED_NOME,
                P.PED_ENDERECO,
                P.PAO_ID,
                P.QUE_ID,
                P.HAM_ID,
                P.ACO_ID,
                PAO.PAO_DESCRICAO,
                QUE.QUE_DESCRICAO,
                HAM.HAM_DESCRICAO,
                ACO.ACO_DESCRICAO
            FROM TB_PEDIDO P
            INNER JOIN TB_PAO PAO ON P.PAO_ID = PAO.PAO_ID
            INNER JOIN TB_QUEIJO QUE ON P.QUE_ID = QUE.QUE_ID
            INNER JOIN TB_HAMBURGUER HAM ON P.HAM_ID = HAM.HAM_ID
            INNER JOIN TB_ACOMPANHAMENTO ACO ON P.ACO_ID = ACO.ACO_ID
        `;
        const banco = new Database();
        const result = await banco.ExecutaComando(sql);

        let listaPedidos = [];
        for (let i = 0; i < result.length; i++) {
            let usuario = new PedidosModel();
            usuario.pedID = result[i]["PED_ID"];
            usuario.pedNome = result[i]["PED_NOME"];
            usuario.pedEnd = result[i]["PED_ENDERECO"];
            usuario.paoID = result[i]["PAO_DESCRICAO"];
            usuario.queID = result[i]["QUE_DESCRICAO"];
            usuario.hamID = result[i]["HAM_DESCRICAO"];
            usuario.acoID = result[i]["ACO_DESCRICAO"];
            listaPedidos.push(usuario);
        }
        return listaPedidos;
    }

    async excluirPedido(id) {
        const sql = "DELETE FROM TB_PEDIDO WHERE PED_ID = ?";
        const banco = new Database();
        let dados = [id];
        const result = await banco.ExecutaComandoNonQuery(sql, dados);
        return result;
    }
}

module.exports = PedidosModel;