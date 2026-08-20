// Espera todo o conteúdo da página carregar antes de executar o código.
document.addEventListener("DOMContentLoaded", function() {

    // 1. Seleciona o elemento que queremos animar.
    const titulo = document.querySelector('.conteudo h1');

    // 2. Adiciona um "ouvinte" de evento que dispara toda vez que o mouse se move na tela.
    document.addEventListener('mousemove', function(e) {
        
        // 3. Calcula o centro da tela.
        const centroX = window.innerWidth / 2;
        const centroY = window.innerHeight / 2;

        // 4. Pega a posição atual do mouse (e.clientX e e.clientY).
        //    Calcula a distância do mouse em relação ao centro da tela.
        const deslocamentoX = e.clientX - centroX;
        const deslocamentoY = e.clientY - centroY;

        // 5. Define a intensidade do movimento.
        //    Um valor menor (ex: 50) torna o movimento mais sutil.
        //    Um valor maior (ex: 10) torna o movimento mais pronunciado.
        const intensidade = 50; 

        // 6. Calcula a posição final do título.
        //    Dividimos o deslocamento pela intensidade para suavizar o movimento.
        const posX = deslocamentoX / intensidade;
        const posY = deslocamentoY / intensidade;

        // 7. Aplica o movimento ao título usando a propriedade CSS 'transform'.
        //    Usamos `translate3d` para um desempenho de animação mais suave.
        titulo.style.transform = `translate3d(${posX}px, ${posY}px, 0) scale(1.2)`; 

    });
});

// JS FEITO POR MATHEUS DONIZETI FERREIRA FRANCO