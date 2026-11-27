console.log("CONTATO.JS FOI CARREGADO!");
// CONFIGURAÇÃO DO EMAILJS
emailjs.init({
    publicKey: "CHHRctFmtGkq_pKUY"
});

const formulario = document.getElementById("formContato");
const painel = document.getElementById("painelAdmin");
const lista = document.getElementById("listaContatos");

// 1. CRIAÇÃO DOS 20 REGISTROS DE TESTE

function criarDadosTeste() {
    const exemplos = [];

    for (let i = 1; i <= 20; i++) {
        exemplos.push({
            id: i,
            nome: "Visitante de teste " + i,
            email: "visitante" + i + "@exemplo.com",
            mensagem: "Esta é uma mensagem de teste número " + i,
            data: new Date().toLocaleString()
        });
    }

    return exemplos;
}

// 2. VERIFICA O LOCALSTORAGE

let contatos = JSON.parse(localStorage.getItem("contatos"));

if (!contatos || contatos.length === 0) {
    contatos = criarDadosTeste();
    salvarContatos();
}

// SALVAR CONTATOS

function salvarContatos() {
    localStorage.setItem("contatos", JSON.stringify(contatos));
}

// 3. RECEBER E ENVIAR NOVAS MENSAGENS

formulario.addEventListener("submit", async function(event) {
    event.preventDefault();

    const novoContato = {
        id: Date.now(),
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        mensagem: document.getElementById("mensagem").value,
        data: new Date().toLocaleString()
    };

    // Salva no navegador
    contatos.push(novoContato);
    salvarContatos();

    const retorno = document.getElementById("retorno");

    retorno.textContent = "Enviando mensagem...";

    // Envia para o seu e-mail
    try {
        await emailjs.send(
            "service_1s7l81o",
            "template_8nq3igr",
            {
                user_name: novoContato.nome,
                user_email: novoContato.email,
                message: novoContato.mensagem,
                date: novoContato.data
            }
        );

        retorno.textContent =
            "Mensagem enviada com sucesso! Obrigado pelo contato.";

    } catch (erro) {
        retorno.textContent =
            "Mensagem salva, mas ocorreu um erro no envio do e-mail.";

        console.error("Erro no EmailJS:", erro);
    }

    formulario.reset();
    mostrarContatos();
});

// 4. MOSTRAR AS MENSAGENS NO PAINEL

function mostrarContatos() {
    lista.innerHTML = "";

    contatos.forEach(function(contato) {
        const item = document.createElement("div");

        const titulo = document.createElement("h3");
        titulo.textContent = contato.nome;

        const email = document.createElement("p");
        email.textContent = "E-mail: " + contato.email;

        const mensagem = document.createElement("p");
        mensagem.textContent = "Mensagem: " + contato.mensagem;

        const data = document.createElement("p");
        data.textContent = "Data: " + contato.data;

        const editar = document.createElement("button");
        editar.textContent = "Editar";

        editar.addEventListener("click", function() {
            editarContato(contato.id);
        });

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";

        excluir.addEventListener("click", function() {
            excluirContato(contato.id);
        });

        item.appendChild(titulo);
        item.appendChild(email);
        item.appendChild(mensagem);
        item.appendChild(data);
        item.appendChild(editar);
        item.appendChild(excluir);

        lista.appendChild(item);
    });
}

// 5. EDITAR UMA MENSAGEM

function editarContato(id) {
    const contato = contatos.find(function(item) {
        return item.id === id;
    });

    if (!contato) return;

    const novoNome = prompt("Digite o novo nome:", contato.nome);
    if (novoNome === null || novoNome.trim() === "") return;

    const novoEmail = prompt("Digite o novo e-mail:", contato.email);
    if (novoEmail === null || novoEmail.trim() === "") return;

    const novaMensagem = prompt(
        "Digite a nova mensagem:", contato.mensagem
    );

    if (novaMensagem === null || novaMensagem.trim() === "") return;

    contato.nome = novoNome;
    contato.email = novoEmail;
    contato.mensagem = novaMensagem;

    salvarContatos();
    mostrarContatos();
}

// 6. EXCLUIR UMA MENSAGEM

function excluirContato(id) {
    const confirmar = confirm("Deseja realmente excluir esta mensagem?");

    if (confirmar) {
        contatos = contatos.filter(function(item) {
            return item.id !== id;
        });

        salvarContatos();
        mostrarContatos();
    }
}

// 7. ABRIR E FECHAR O PAINEL ADMINISTRATIVO

document.addEventListener("keydown", function(event) {
    if (
        event.ctrlKey &&
        event.shiftKey &&
        event.key.toLowerCase() === "a"
    ) {
        event.preventDefault();

        painel.hidden = !painel.hidden;

        if (!painel.hidden) {
            mostrarContatos();
        }
    }
});
