function voltar() {
  window.history.back();
}

document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.lesoes-tab');
  const cards = document.querySelectorAll('.lesoes-card');

  if (!tabs.length || !cards.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;

      cards.forEach(card => {
        const category = card.dataset.category;
        if (filter === 'all') {
          card.style.display = 'grid';
        } else if (filter === 'spine') {
          card.style.display = 'none';
        } else {
          card.style.display = category === filter ? 'grid' : 'none';
        }
      });
    });
  });
});
