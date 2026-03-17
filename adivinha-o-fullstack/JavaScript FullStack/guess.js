let numeroSecreto = Math.floor(Math.random() * 100);
let contador = 0;
window.onload = function() {
    document.getElementById("seta").style.display = "none";
    document.getElementById("trofeu").style.display = "none";
};

function verificar() {

    let valor = Number(document.getElementById("numero").value);
    let seta = document.getElementById("seta");
    let trofeu = document.getElementById("trofeu");
    let mensagem = document.getElementById("mensagem");
    let tentativasEl = document.getElementById("tentativas");

    contador++;
    tentativasEl.innerText = `Tentativa: ${contador}`;

    if (valor === numeroSecreto) {
        mensagem.innerText = "VOCÊ ACERTOUUUUUUU!!!!!!";
        document.body.style.backgroundColor = "green";
        trofeu.style.display = "block"; 
        seta.style.display = "none";  
    }
    else if (valor < numeroSecreto) {
        mensagem.innerText = "O número é maior";
        document.body.style.backgroundColor = "darkred";
        seta.style.transform = "rotate(0deg)"; 
        trofeu.style.display = "none";
        seta.style.display = "block";
    }
    else {
        mensagem.innerText = "O número é menor";
        document.body.style.backgroundColor = "darkred";
        seta.style.transform = "rotate(180deg)"; 
        trofeu.style.display = "none";
        seta.style.display = "block";
    }

}