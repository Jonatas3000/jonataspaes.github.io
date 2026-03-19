document.getElementById("formContato").addEventListener("submit", function(e) {
    e.preventDefault();

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let mensagem = document.getElementById("mensagem").value;

    // Verifica se está vazio
    if(nome === "" || email === "" || mensagem === "") {
        alert("Preencha todos os campos!");
        return;
    }

    // Validação de email simples
    if(!email.includes("@") || !email.includes(".")) {
        alert("Email inválido!");
        return;
    }

    // Sucesso
    alert("Mensagem enviada com sucesso!");

    // Limpa formulário
    document.getElementById("formContato").reset();
});