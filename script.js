function enviarWhatsApp() {

    let nome = document.getElementById("nome").value;

    let telefone = document.getElementById("telefone").value;

    let servico = document.getElementById("servico").value;

    let barbeiro = document.getElementById("barbeiro").value;

    let data = document.getElementById("data").value;

    let hora = document.getElementById("hora").value;

    let obs = document.getElementById("obs").value;

    let numero = "258852919521";

    let mensagem =
`*NOVA MARCAÇÃO*%0A%0A
👤 Nome: ${nome}%0A
📞 Telefone: ${telefone}%0A
✂ Serviço: ${servico}%0A
💈 Barbeiro: ${barbeiro}%0A
📅 Data: ${data}%0A
🕒 Hora: ${hora}%0A
📝 Observações: ${obs}`;

    let url =
`https://wa.me/${numero}?text=${mensagem}`;

    window.open(url, "_blank");
}
