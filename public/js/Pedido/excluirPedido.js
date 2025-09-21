
document.addEventListener('DOMContentLoaded', ()=> {

    const btn = document.querySelectorAll('.btnExcluir');
    for (let i = 0; i < btn.length; i++) {
        btn[i].addEventListener('click', excluir);
    }

    function excluir() {
        const id = this.dataset.id;
        
        if (id) {

            if (confirm("Deseja cancelar esse pedido?")) {

                fetch("/pedido", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({id: id})
                })
                .then((res)=> {
                    return res.json();
                })
                .then((corpo)=> {
                    alert(corpo.msg);
                    if(corpo.ok) {
                        window.location.reload();
                    }
                })
            }
        } else {
            alert('ID nao encontrado!');
        }
    }
})