function verificarResposta() {

    const resposta = document.querySelector(
        'input[name="quiz"]:checked'
    );

    if (!resposta) {
        document.getElementById("resultado").innerHTML =
            "Selecione uma alternativa.";
        return;
    }

    if (resposta.value === "C") {
        document.getElementById("resultado").innerHTML =
            "✅ Resposta correta: Rotação de culturas e conservação do solo.";
    } else {
        document.getElementById("resultado").innerHTML =
            "❌ Resposta incorreta. A resposta correta é: C) Rotação de culturas e conservação do solo.";
    }
}