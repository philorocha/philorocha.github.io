document.getElementById("form-contato").addEventListener("submit", function (e) {
    e.preventDefault();

    //Criação das variáveis com os dados do formulário
    const inputNome = document.getElementById("nome");
    const inputEmail = document.getElementById("email");
    const inputMensagem = document.getElementById("mensagem");
    const divResultado = document.getElementById("resultado");

    //Remoção dos espaços em branco das variáveis (se houver)
    const nome = inputNome.value.trim();
    const email = inputEmail.value.trim();
    const mensagem = inputMensagem.value.trim();

    // Limpa o resultado anterior a cada envio
    divResultado.innerHTML = "";

    //array para armazenamento dos erros
    const erros = [];

    if (nome.length === 0) {
        erros.push("O campo nome é obrigatório!"); //se o comprimento do nome for igual a zero, adiciona ao array de erros
    }

    if (!email.includes("@") || !email.includes(".")) { //se o email não incluir @ ou . adiciona no array de erros
        erros.push("E-mail inválido!");
    }

    if (mensagem.length === 0) { //se o comprimento da mensagem for igual a zero, adiciona ao array de erros
        erros.push("O campo mensagem é obrigatório");
    }

    if (erros.length > 0) { //verifica o tamanho do array de erros, se for maior que zero, cria um lista não ordenada e adiciona seus itens de erro
        const listaErros = document.createElement("ul");
        listaErros.setAttribute("id", "listaErros");

        erros.forEach((textoErro) => {
            const itemLista = document.createElement("li");
            itemLista.style.color = "red";
            itemLista.textContent = textoErro;
            listaErros.appendChild(itemLista);
        });

        divResultado.appendChild(listaErros);
        return;
    }

    alert("Mensagem enviada com sucesso!"); // em caso de sucesso, exibe do alert com a mensagem: "Mensagem enviada com sucesso!"
    limpaform(); //chama a função limpaform() para limpar os campos do formulário
});

function limpaform() {
    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";
    document.getElementById("mensagem").value = "";
}