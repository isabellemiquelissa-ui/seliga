document.addEventListener('DOMContentLoaded', () => {
  const kite = document.getElementById('kite');
  const btnTheme = document.getElementById('btn-theme');
  const storyText = document.querySelector('.story-text');

  // Animação extra de vento ao clicar na pipa
  kite.addEventListener('click', () => {
    kite.classList.remove('kite-gust');
    void kite.offsetWidth; // Reinicia a animação CSS
    kite.classList.add('kite-gust');
  });

  // Alterna um fundo claro atrás do texto para facilitar a leitura
  btnTheme.addEventListener('click', () => {
    storyText.classList.toggle('reading-mode');
    
    if (storyText.classList.contains('reading-mode')) {
      btnTheme.textContent = 'Padrão Original';
    } else {
      btnTheme.textContent = 'Modo Leitura';
    }
  });
});

