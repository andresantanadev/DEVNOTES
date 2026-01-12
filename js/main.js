document.addEventListener('DOMContentLoaded', () => {
    console.log('Dev Notes - Sistema Carregado');
    
    // Aqui podemos adicionar animações futuras ou lógica de busca
});

// Função para copiar código
function copyCode(button) {
    // Encontra o elemento <code> dentro do container pai
    const codeBlock = button.parentElement.nextElementSibling.querySelector('code');
    const codeText = codeBlock.innerText;

    // Copia para a área de transferência
    navigator.clipboard.writeText(codeText).then(() => {
        // Feedback visual (Muda o texto do botão)
        const originalText = button.innerText;
        button.innerText = 'Copiado!';
        button.classList.remove('btn-outline-secondary');
        button.classList.add('btn-success');

        // Volta ao normal depois de 2 segundos
        setTimeout(() => {
            button.innerText = originalText;
            button.classList.remove('btn-success');
            button.classList.add('btn-outline-secondary');
        }, 2000);
    });
}