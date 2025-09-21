
document.addEventListener('DOMContentLoaded', ()=> {

    const btn = document.getElementById('btnGravar');
    btn.addEventListener('click', realizarPedido);

    function realizarPedido() {

        const nome = document.getElementById('nome');
        const endereco = document.getElementById('endereco');
        const selPao = document.getElementById('selPao');
        const selQue = document.getElementById('selQue');
        const selHam = document.getElementById('selHam');
        const selAco = document.getElementById('selAco');
        let listaValidar = [];

        if (nome.value == "") listaValidar.push(nome);
        if (endereco.value == "") listaValidar.push(endereco);
        if (selPao.value == "0") listaValidar.push(selPao);
        if (selQue.value == "0") listaValidar.push(selQue);
        if (selHam.value == "0") listaValidar.push(selHam);
        if (selAco.value == "0") listaValidar.push(selAco);

        if (listaValidar.length == 0) {

            obj = {
                nome: nome.value,
                endereco: endereco.value,
                selPao: selPao.value,
                selQue: selQue.value,
                selHam: selHam.value,
                selAco: selAco.value,
            }

            fetch("/pedido/rPedido", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(obj)
            })
            .then((res)=> {
                return res.json();
            })
            .then((corpo)=> {
                alert(corpo.msg);
            })

        } else {
            for (let i = 0; i < listaValidar.length; i++) {
                listaValidar[i].style.borderColor = "red";
            }
        }
    }
})