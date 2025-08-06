let amigosSecretos = [];

function adicionarAmigo() {
    let colegas = document.querySelector("input").value;

    if (colegas !== "") {
        amigosSecretos.push(colegas);
        mostrarLista();
    } else {
        alert("Vejo que faltou os nomes, vamos tentar novamente!");
    }
    limparCampo();
}

function mostrarLista() {
    let lista = document.getElementById("listaAmigos");

    lista.innerHTML = "";

    for (let i = 0; i < amigosSecretos.length; i++) {
        let item = document.createElement("li");
        item.textContent = amigosSecretos[i];
        lista.appendChild(item);
    }
}

function sortearAmigo() {
    let sorteio = Math.floor(Math.random() * amigosSecretos.length);

    if (amigosSecretos.length === 0) {
        alert("A lista ainda não foi preenchida!");
    } else {
        let amigoSorteado = amigosSecretos[sorteio];

        let resultado = document.getElementById("resultado");
        resultado.innerHTML = `O seu amigo secreto é ${amigoSorteado}!`
        document.getElementById("btnSortear").disabled = true;
    }
}

function limparCampo() {
    colegas = document.querySelector("input");
    colegas.value = "";
}
