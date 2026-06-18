// Seleciona os elementos do HTML que serão manipulados
const items = document.querySelectorAll('.bulletin-item');
const btn = document.getElementById('next-btn');
let currentIndex = 0;

// Adiciona o evento de clique ao botão
btn.addEventListener('click', () => {
    // Esconde o texto que está visível atualmente
    items[currentIndex].classList.remove('active');
    
    // Calcula o próximo índice (retorna ao 0 se chegar ao final da lista)
    currentIndex = (currentIndex + 1) % items.length;
    
    // Mostra o novo texto correspondente ao novo índice
    items[currentIndex].classList.add('active');
    
    // Atualiza o texto do botão de acordo com a etapa
    if (currentIndex === items.length - 1) {
        btn.textContent = "Ver do Início";
    } else {
        btn.textContent = "Próxima Atualização";
    }
});