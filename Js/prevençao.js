document.querySelectorAll('.bloco').forEach(bloco => {
  bloco.addEventListener('mouseenter', () => {
    bloco.style.backgroundColor = '#e8ecff';
  });
  bloco.addEventListener('mouseleave', () => {
    bloco.style.backgroundColor = '#ffffff';
  });
});
