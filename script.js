// Elementos do DOM
const bannerText = document.getElementById('bannerText');
const speedSlider = document.getElementById('speedSlider');
const speedDisplay = document.getElementById('speedDisplay');

// Função para atualizar a velocidade da animação
function updateSpeed() {
    const speed = speedSlider.value;
    speedDisplay.textContent = speed + 's';
    bannerText.style.animation = `slideText ${speed}s linear infinite`;
}

// Event listener para o slider
speedSlider.addEventListener('input', updateSpeed);

// Inicializar com valor padrão
updateSpeed();
