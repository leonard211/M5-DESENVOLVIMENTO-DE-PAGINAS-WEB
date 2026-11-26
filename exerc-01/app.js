const jogador = {

    nome: "Thibaut Courtois",
    cargo: "Guarda-redes",
    tema: "Real Madrid",
    empresa: "Bélgica"

};

const botao = document.querySelector("#atualizar");

botao.addEventListener("click", () => {

    document.querySelector("#nome").textContent =
        jogador.nome;

    document.querySelector("#cargo").textContent =
        jogador.cargo;

    document.querySelector("#tema").textContent =
        jogador.tema;

    document.querySelector("#empresa").textContent =
        jogador.empresa;

    document.querySelector("#imagem").style.display = "block";

    document.querySelector("#cartao").classList.add("border-primary");

    botao.style.backgroundColor = "transparent";
    botao.style.color = "black";
    botao.style.border = "1px solid black";

});