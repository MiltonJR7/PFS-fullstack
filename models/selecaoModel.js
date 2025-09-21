
const Database = require('../utils/database');
class SelecaoModel {

    #paoID;
    #paoDesc;
    #queID;
    #queDesc;
    #hamID;
    #hamDesc;
    #acoID;
    #acoDesc;

    get paoID() { return this.#paoID; }
    set paoID(value) { this.#paoID = value; }
    get paoDesc() { return this.#paoDesc; }
    set paoDesc(value) { this.#paoDesc = value; }

    get queID() { return this.#queID; }
    set queID(value) { this.#queID = value; }
    get queDesc() { return this.#queDesc; }
    set queDesc(value) { this.#queDesc = value; }

    get hamID() { return this.#hamID; }
    set hamID(value) { this.#hamID = value; }
    get hamDesc() { return this.#hamDesc; }
    set hamDesc(value) { this.#hamDesc = value; }

    get acoID() { return this.#acoID; }
    set acoID(value) { this.#acoID = value; }
    get acoDesc() { return this.#acoDesc; }
    set acoDesc(value) { this.#acoDesc = value; }

    constructor({paoID, paoDesc, queID, queDesc, hamID, hamDesc, acoID, acoDesc} = {}) {
        this.#paoID = paoID;
        this.#paoDesc = paoDesc;
        this.#queID = queID;
        this.#queDesc = queDesc;
        this.#hamID = hamID;
        this.#hamDesc = hamDesc;
        this.#acoID = acoID;
        this.#acoDesc = acoDesc;
    }

    async listarPao() {
        const sql = "SELECT * FROM TB_PAO";
        const banco = new Database();
        const result = await banco.ExecutaComando(sql);
        let listaPao = [];

        for(let i = 0; i < result.length; i++) {
            listaPao.push(new SelecaoModel({paoID: result[i]["PAO_ID"], paoDesc: result[i]["PAO_DESCRICAO"]}));
        }
        return listaPao;
    }

    async listarQue() {
        const sql = "SELECT * FROM TB_QUEIJO";
        const banco = new Database();
        const result = await banco.ExecutaComando(sql);
        let listaQue = [];

        for(let i = 0; i < result.length; i++) {
            listaQue.push(new SelecaoModel({queID: result[i]["QUE_ID"], queDesc: result[i]["QUE_DESCRICAO"]}));
        }
        return listaQue;
    }

    async listarHam() {
        const sql = "SELECT * FROM TB_HAMBURGUER";
        const banco = new Database();
        const result = await banco.ExecutaComando(sql);
        let listaHam = [];

        for(let i = 0; i < result.length; i++) {
            listaHam.push(new SelecaoModel({hamID: result[i]["HAM_ID"], hamDesc: result[i]["HAM_DESCRICAO"]}));
        }
        return listaHam;
    }

    async listarAco() {
        const sql = "SELECT * FROM TB_ACOMPANHAMENTO";
        const banco = new Database();
        const result = await banco.ExecutaComando(sql);
        let listaAco = [];

        for(let i = 0; i < result.length; i++) {
            listaAco.push(new SelecaoModel({acoID: result[i]["ACO_ID"], acoDesc: result[i]["ACO_DESCRICAO"]}));
        }
        return listaAco;
    }
}

module.exports = SelecaoModel;