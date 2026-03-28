// Requisito: Implementar funções JavaScript para deixar o sistema dinâmico

// 1. Função Temporal (setInterval)
// Atualiza a hora em tempo real no cabeçalho do site
function atualizarRelogio() {
    const agora = new Date();
    // Formata a hora no padrão brasileiro
    const horaFormatada = agora.toLocaleTimeString('pt-BR'); 
    
    // Pega o elemento HTML pelo ID e injeta o texto
    document.getElementById('relogio-dinamico').innerText = `Horário de Atendimento Local: ${horaFormatada}`;
}

// Chama a função imediatamente para não ficar em branco no primeiro segundo
atualizarRelogio();
// Usa setInterval (função temporal) para atualizar o relógio a cada 1000 milissegundos (1 segundo)
setInterval(atualizarRelogio, 1000);


// 2. Função de Interatividade e Validação do Formulário
function validarFormulario(event) {
    // Evita que a página recarregue ao clicar em enviar (comportamento padrão)
    event.preventDefault(); 

    // Pega o nome digitado no formulário para personalizar a mensagem
    const nomeCliente = document.getElementById('nome').value;

    // Dispara um alerta dinâmico confirmando a ação
    alert(`Obrigado, ${nomeCliente}! Seu agendamento foi recebido pelo PetShop BigFish. Entraremos em contato em breve para confirmar.`);
    
    // Limpa o formulário após o envio
    event.target.reset();
}