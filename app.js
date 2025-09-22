//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
let amigo = [];

function adicionarAmigo() {
    let input = document.getElementById("amigo");
    let nome = input.value.trim();

    if (nome === "") {
        alert("Insira um nome!");
    } else {
        amigo.push(nome);
    }
    atualizarLista();
    console.log(amigo)
    limparCampo();
}

function atualizarLista() {
    let lista = document.getElementById("listaAmigos");

    lista.innerHTML = "";

    for (let i = 0; i < amigo.length, i++;) {
        let li = document.createElement("li");

        li.textContent = amigo[i];
        lista.appendChild(li);
    }
}

function limparCampo() {
    input = document.getElementById("amigo");
    input.value = "";
}



