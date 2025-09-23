#  README.md — Amigo Secreto

## Sobre o projeto
Este projeto é uma aplicação simples de **Amigo Secreto**, desenvolvida em **HTML, CSS e JavaScript**.  
O objetivo é praticar manipulação do DOM(Document Object Model | Modelo de Objeto do Documento), validações e sorteio aleatório de elementos de um array.

---
## 🎨 Tecnologias utilizadas

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E)

---
## 📂 Estrutura do projeto
```
📁 Amigo-Secreto
 ┣ 📄 index.html   → Estrutura HTML
 ┣ 📄 style.css    → Estilos e layout
 ┣ 📄 app.js       → Lógica em JavaScript
 ┗ 📁 assets       → Imagens utilizadas
```
---

## 🧑‍💻 Funcionalidades obrigatórias

As seguintes funções foram implementadas conforme os requisitos do desafio:

### 🔹 Parte 1 — `adicionarAmigo()`
- Captura o valor do campo de entrada (`input#amigo`) usando `document.getElementById`.
- Valida se o valor está vazio:
  - Caso esteja, mostra o alerta: **"Insira um nome!"**.
- Adiciona o nome ao array `amigo` usando `.push()`.
- Chama `atualizarLista()` para exibir o novo nome.
- Limpa o campo de entrada chamando `limparCampo()`.

---

### 🔹 Parte 2 — `atualizarLista()`
- Seleciona o elemento `<ul id="listaAmigos">`.
- Limpa a lista existente com `lista.innerHTML = ""`.
- Percorre o array `amigo` usando `forEach` e:
  - Cria um `<li>` para cada nome.
  - Cria um `<span>` com um botão `"X"` (classe `fechar`) para permitir exclusão.
  - Adiciona os elementos à lista no DOM.

---

### 🔹 Parte 3 — `sortearAmigo()`
- Valida se existem pelo menos **3 nomes** na lista.  
  Caso contrário, exibe o alerta: **"Adicione 3 nomes na lista!"**.
- Gera um índice aleatório com `Math.random()` e `Math.floor()`.
- Seleciona o amigo correspondente no array.
- Exibe o sorteado dentro de `<ul id="resultado">`.
- Habilita o botão **Novo Jogo** para reiniciar.

---

## ✨ Melhorias implementadas

Além das funções obrigatórias, foram adicionadas melhorias para tornar o projeto mais completo:

- **`limparCampo()`**  
  Limpa o campo de entrada após adicionar um nome.

- **Botão "X" para remover nomes da lista**  
  - Cada nome da lista recebe um `<span class="fechar">X</span>`.
  - A função `fechar()` remove o item clicado da lista e do array.

- **`novoJogo()`**  
  - Limpa a lista de amigos e o resultado do sorteio.
  - Desativa novamente o botão de **Novo Jogo** até que haja um novo sorteio.

- **Entrada com tecla Enter**  
  - Foi adicionado um `document.addEventListener("keydown")` que chama `adicionarAmigo()` ao pressionar Enter.


---

## ▶️ Como executar
1. Clone ou baixe o repositório.
2. Abra o arquivo `index.html` em um navegador.
3. Digite o nome no campo de entrada e clique em **Adicionar**.
4. Adicione no mínimo 3 nomes.
5. Clique em **Sortear amigo** para sortear.
6. Use **Novo Jogo** para reiniciar a brincadeira.

---
## 🏅 Badge conquistado | Challenge One Education | Alura & Oracle

Este projeto foi concluído no programa **One Education | T9**, e como reconhecimento recebi o seguinte badge:

![Badge da Alura](assets/badge.png)

