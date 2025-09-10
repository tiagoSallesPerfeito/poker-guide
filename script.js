document.addEventListener('DOMContentLoaded', () => {
    // Referências para os elementos principais
    const positionButtons = document.querySelectorAll('.positions button');
    const rangeContainers = document.querySelectorAll('.range-container');
    const backToTopButton = document.querySelector('.back-to-top');

    /**
     * Alterna a visibilidade dos ranges e a classe de "ativo" nos botões.
     * @param {string} position - A posição de poker (ex: 'utg').
     */
    const showRange = (position) => {
        // Oculta todos os ranges e remove a classe 'visible'
        rangeContainers.forEach(container => {
            container.classList.add('hidden');
            container.classList.remove('visible');
        });

        // Mostra o range selecionado e adiciona a classe 'visible'
        const selectedRange = document.getElementById(`${position}-range`);
        if (selectedRange) {
            selectedRange.classList.remove('hidden');
            selectedRange.classList.add('visible');
        }
    };

    /**
     * Adiciona funcionalidade de clique aos botões de posição.
     */
    positionButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Obtém a posição do atributo 'data-range'
            const position = button.dataset.range;
            
            // Remove a classe 'active' de todos os botões
            positionButtons.forEach(btn => btn.classList.remove('active'));
            
            // Adiciona a classe 'active' ao botão clicado
            button.classList.add('active');
            
            // Exibe o range correspondente
            showRange(position);
        });
    });

    /**
     * Controla a visibilidade do botão "Voltar ao topo" com uma transição suave.
     */
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopButton.style.opacity = '1';
            backToTopButton.style.pointerEvents = 'auto';
        } else {
            backToTopButton.style.opacity = '0';
            backToTopButton.style.pointerEvents = 'none';
        }
    });

    // Início da aplicação: define o estado inicial
    showRange('utg');
    
    // Adiciona a classe 'active' ao botão inicial
    const initialButton = document.querySelector('[data-range="utg"]');
    if (initialButton) {
        initialButton.classList.add('active');
    }
});