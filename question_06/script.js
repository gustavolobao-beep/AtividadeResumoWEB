function mostrarCores() {
    var time = document.getElementById("nomeTime").value.toLowerCase();

    if (time === "flamengo") {
        document.write("As cores do Flamengo são vermelho e preto.");
    } else if (time === "palmeiras") {
        document.write("As cores do Palmeiras são verde e branco.");
    } else if (time === "corinthians") {
        document.write("As cores do Corinthians são preto e branco.");
    } else if (time === "são paulo" || time === "sao paulo") {
        document.write("As cores do São Paulo são vermelho, branco e preto.");
    } else {
        document.write("Time não cadastrado no sistema.");
    }
}