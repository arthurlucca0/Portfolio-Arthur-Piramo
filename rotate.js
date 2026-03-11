const texts = ['HTML', 'Css', 'Js', 'C#', 'MySQL', 'PHP', 'Python'];
const container = document.getElementById('rotatingTextContainer');
let current = 0;

function showNextText() {
  // limpar anterior
  container.innerHTML = '';

  // criar nova span para texto
  const span = document.createElement('span');
  span.className = 'rotating-text';
  span.textContent = texts[current];
  container.appendChild(span);

  // força reflow para aplicar animação
requestAnimationFrame(() => {
  span.style.transform = 'translateY(0)';
  span.style.opacity = '1';
});

  // preparar próximo
  current = (current + 1) % texts.length;
}

// iniciar
showNextText();
setInterval(() => {
  // animar saída da atual
  const currentSpan = container.querySelector('.rotating-text');
if (currentSpan) {
  currentSpan.style.transform = 'translateY(-100%)';
  currentSpan.style.opacity = '0';
}

  // após a animação sair, trocar
  setTimeout(showNextText, 500); // igual ao tempo da animação
}, 2500); // intervalo total 2.5s (ajuste para 2000ms se quiser)

