let amigo = [];

function adicionarAmigo() {

    let input = document.getElementById("amigo");
    let nome = input.value.trim();

    if (nome === "") {
        alert("Insira um nome!");
        return;
    }

    amigo.push(nome);
    atualizarLista();
    limparCampo();
}

function atualizarLista() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    amigo.forEach(nome => {
        let li = document.createElement("li");
        let span = document.createElement("span");
        let spanNome = document.createElement("span")
        span.innerHTML = " X";
        span.classList.add("fechar")
        span.addEventListener("click", fechar)
        spanNome.innerHTML = nome;
        li.appendChild(spanNome);
        li.appendChild(span);
        lista.appendChild(li);
    });
}


function sortearAmigo() {
    if (amigo.length > 2) {
        let ul = document.getElementById("resultado");
        let resultado = Math.floor(Math.random() * amigo.length + 1);

        let li = document.createElement("li");
        li.innerHTML = amigo[resultado - 1];
        ul.appendChild(li);
        let botaoNovoJogo = document.getElementById("novoJogo");
        botaoNovoJogo.removeAttribute("disabled");
    } else {
        alert("Adicione 3 nomes na lista!");
    }
}

function limparCampo() {
    input = document.getElementById("amigo");
    input.value = "";
}

function novoJogo() {
    let ul = document.getElementById("listaAmigos");
    ul.innerHTML = "";
    amigo = [];
    document.getElementById("resultado").innerHTML = "";

}

function fechar(elemento) {
    let li = elemento.target.previousElementSibling;
    let nomes = amigo.filter(nome => nome != li.innerText);
    amigo = nomes;

    li.parentNode.remove();

}

document.addEventListener("keydown", e => {
    if (e.key == "Enter") {
        adicionarAmigo();
    }
})
