let totalLogs = 0;
let versaoAtual = 1.0;

function gerarLog() {

    totalLogs++;

    let lista = document.getElementById("logs");

    let item = document.createElement("li");

    item.textContent = "Log gerado às " +
        new Date().toLocaleTimeString();

    lista.appendChild(item);

    document.getElementById("contador").textContent =
        totalLogs;
}

function deploy() {

    versaoAtual += 0.1;

    document.getElementById("versao").textContent =
        "Versão " + versaoAtual.toFixed(1);
}