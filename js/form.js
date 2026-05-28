
//class contato

class contato {
    constructor(nome, email, telefone, contato, mensagem) {
        this.nome = nome;
        this.email = email;
        this.telefone = telefone;
        this.contato = contato;
        this.mensagem = mensagem
    }
}

//Função que ativa/desativa o botão Enviar conforme o checkbox
function validarBotao() {
    var checkbox = document.getElementById("aceiteTermos");
    var botao = document.getElementById("btnEnviar");

    // Se o checkbox estiver marcado, desabilita = falso (ou seja, habilita o botão)
    botao.disabled = !checkbox.checked;
}

function Post(form) {

    //Impede a página de recarregar e sumir com o console
    event.preventDefault();

    //capturando os dados usando o atributo "name" do HTML
    let data = new contato(form.elements.namedItem("nome").value,
        form.elements.namedItem("email").value,
        form.elements.namedItem("telefone").value,
        form.elements.namedItem("contato").value,
        form.elements.namedItem("mensagem").value);

    //Exibe o objeto organizado com todas as respostas no console
    console.log(data);

    //Alerta de sucesso usando o nome capturado
    alert('Obrigado sr(a) ' + data.nome + ', os seus dados foram encaminhados com sucesso!');

    // Limpando os campos de texto e select
    document.getElementById("nome").value = ""
    document.getElementById("email").value = ""
    document.getElementById("telefone").value = ""
    document.getElementById("contato").value = ""
    document.getElementById("mensagem").value = ""

    // Limpando e resetando os novos checkboxes e o botão
    document.getElementById("aceiteTermos").checked = false;
    document.getElementById("receberNovidades").checked = false;
    document.getElementById("btnEnviar").disabled = true; // Desabilita o botão novamente
}

function Enviar() {

    var nome = document.getElementById("nomeid");

    if (nome.value != "") {
        alert('Obrigado sr(a) ' + nome.value + ' os seus dados foram encaminhados com sucesso');
    }




}