const campoData = document.getElementById("data");

campoData.addEventListener("keyup", function () {
    let valor = campoData.value;

    // Remove tudo que não for número
    valor = valor.replace(/\D/g, "");

    // Insere as barras automaticamente
    if (valor.length > 2 && valor.length <= 4) {
        valor = valor.replace(/(\d{2})(\d+)/, "$1/$2");
    } 
    else if (valor.length > 4) {
        valor = valor.replace(/(\d{2})(\d{2})(\d+)/, "$1/$2/$3");
    }

    campoData.value = valor;
});