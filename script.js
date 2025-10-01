const botoesNavegacao = document.querySelectorAll('.nav-btn');
const secoes = document.querySelectorAll('.secao');

function mostrarSecao(idSecao) {
    secoes.forEach(secao => {
        secao.classList.remove('ativa');
    });
    
    botoesNavegacao.forEach(botao => {
        botao.classList.remove('ativo');
    });
    
    const secaoAtiva = document.getElementById(idSecao);
    const botaoAtivo = document.querySelector(`[data-target="${idSecao}"]`);
    
    if (secaoAtiva) {
        secaoAtiva.classList.add('ativa');
    }
    
    if (botaoAtivo) {
        botaoAtivo.classList.add('ativo');
    }
}

botoesNavegacao.forEach(botao => {
    botao.addEventListener('click', () => {
        const target = botao.getAttribute('data-target');
        mostrarSecao(target);
    });
});

// Mostrar a seção "Sobre" por padrão ao carregar a página
mostrarSecao('sobre');