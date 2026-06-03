// Profile System - Gerencia perfil do utilizador, IMC, tema e tamanho de fonte
class ProfileSystem {
  constructor() {
    this.profileData = this.loadProfile();
    this.init();
  }

  init() {
    this.createProfileModal();
    this.createProfileButton();
    this.loadTheme();
    this.loadFontSize();
    this.attachEventListeners();
  }

  // === ARMAZENAMENTO ===
  loadProfile() {
    const saved = localStorage.getItem('sportcare_profile');
    return saved ? JSON.parse(saved) : {
      idade: '',
      sexo: '',
      altura: '',
      imc: '',
      metaPeso: '',
      tema: 'light',
      fontSize: 100
    };
  }

  saveProfile() {
    localStorage.setItem('sportcare_profile', JSON.stringify(this.profileData));
  }

  // === TEMA (ESCURO/CLARO) ===
  createProfileButton() {
    const nav = document.querySelector('nav .nav-container');
    if (!nav) return;

    // Adicionar container para ícones na direita
    let iconContainer = nav.querySelector('.nav-icons');
    if (!iconContainer) {
      iconContainer = document.createElement('div');
      iconContainer.className = 'nav-icons';
      nav.appendChild(iconContainer);
    }

    // Botão de Perfil
    const profileBtn = document.createElement('a');
    profileBtn.className = 'nav-icon-btn profile-btn';
    profileBtn.title = 'Ir para Perfil';
    profileBtn.href = 'profile.html';
    profileBtn.innerHTML = '<i class="fa-solid fa-user-circle"></i>';

    // Botão Modo Escuro/Claro
    const themeBtn = document.createElement('button');
    themeBtn.className = 'nav-icon-btn theme-btn';
    themeBtn.title = 'Alternar tema';
    themeBtn.id = 'theme-toggle-btn';
    themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    themeBtn.addEventListener('click', () => this.toggleTheme());

    // Botão Tamanho de Letra
    const fontSizeContainer = document.createElement('div');
    fontSizeContainer.className = 'font-size-controls';

    const decreaseBtn = document.createElement('button');
    decreaseBtn.className = 'nav-icon-btn font-btn';
    decreaseBtn.title = 'Diminuir letra';
    decreaseBtn.innerHTML = '<i class="fa-solid fa-minus"></i>';
    decreaseBtn.addEventListener('click', () => this.decreaseFontSize());

    const fontLabel = document.createElement('span');
    fontLabel.className = 'font-label';
    fontLabel.textContent = 'A';

    const increaseBtn = document.createElement('button');
    increaseBtn.className = 'nav-icon-btn font-btn';
    increaseBtn.title = 'Aumentar letra';
    increaseBtn.innerHTML = '<i class="fa-solid fa-plus"></i>';
    increaseBtn.addEventListener('click', () => this.increaseFontSize());

    fontSizeContainer.appendChild(decreaseBtn);
    fontSizeContainer.appendChild(fontLabel);
    fontSizeContainer.appendChild(increaseBtn);

    // Adicionar à navbar
    iconContainer.appendChild(profileBtn);
    iconContainer.appendChild(themeBtn);
    iconContainer.appendChild(fontSizeContainer);
  }

  createProfileModal() {
    if (document.getElementById('profile-modal')) return;

    const modal = document.createElement('div');
    modal.id = 'profile-modal';
    modal.className = 'profile-modal';
    modal.innerHTML = `
      <div class="profile-modal-content">
        <div class="profile-modal-header">
          <h2>Meu Perfil</h2>
          <button class="modal-close">&times;</button>
        </div>

        <div class="profile-form">
          <div class="form-group">
            <label for="idade">Idade:</label>
            <input type="number" id="idade" min="1" max="120" placeholder="Ex: 25">
          </div>

          <div class="form-group">
            <label for="sexo">Sexo:</label>
            <select id="sexo">
              <option value="">Selecione...</option>
              <option value="masculino">Masculino</option>
              <option value="feminino">Feminino</option>
              <option value="outro">Outro</option>
            </select>
          </div>

          <div class="form-group">
            <label for="altura">Altura (cm):</label>
            <input type="number" id="altura" min="100" max="250" placeholder="Ex: 175">
          </div>

          <div class="form-group">
            <label for="peso">Peso (kg):</label>
            <input type="number" id="peso" min="20" max="300" step="0.1" placeholder="Ex: 70.5">
          </div>

          <button id="calcular-imc-btn" class="btn-calcular-imc">Calcular IMC</button>

          <div id="imc-resultado" class="imc-resultado" style="display: none;">
            <p>IMC: <strong id="imc-valor">--</strong></p>
            <p id="imc-categoria">--</p>
          </div>

          <div class="form-group">
            <label for="metaPeso">Meta de Peso (kg):</label>
            <input type="number" id="metaPeso" min="20" max="300" step="0.1" placeholder="Ex: 65">
          </div>

          <button id="salvar-perfil-btn" class="btn-salvar-perfil">Guardar Perfil</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    // Event listeners do modal
    modal.querySelector('.modal-close').addEventListener('click', () => this.closeProfileModal());
    modal.addEventListener('click', (e) => {
      if (e.target === modal) this.closeProfileModal();
    });

    document.getElementById('calcular-imc-btn').addEventListener('click', () => this.calculateIMC());
    document.getElementById('salvar-perfil-btn').addEventListener('click', () => this.saveProfileData());

    this.loadProfileForm();
  }

  openProfileModal() {
    const modal = document.getElementById('profile-modal');
    if (modal) {
      modal.style.display = 'flex';
      this.loadProfileForm();
    }
  }

  closeProfileModal() {
    const modal = document.getElementById('profile-modal');
    if (modal) modal.style.display = 'none';
  }

  loadProfileForm() {
    document.getElementById('idade').value = this.profileData.idade || '';
    document.getElementById('sexo').value = this.profileData.sexo || '';
    document.getElementById('altura').value = this.profileData.altura || '';
    document.getElementById('metaPeso').value = this.profileData.metaPeso || '';

    if (this.profileData.imc) {
      const resultado = document.getElementById('imc-resultado');
      document.getElementById('imc-valor').textContent = this.profileData.imc;
      document.getElementById('imc-categoria').textContent = this.getIMCCategory(this.profileData.imc);
      resultado.style.display = 'block';
    }
  }

  calculateIMC() {
    const altura = parseFloat(document.getElementById('altura').value);
    const peso = parseFloat(document.getElementById('peso').value);

    if (!altura || !peso || altura <= 0 || peso <= 0) {
      alert('Por favor, introduza altura e peso válidos');
      return;
    }

    const alturaMetros = altura / 100;
    const imc = (peso / (alturaMetros * alturaMetros)).toFixed(1);

    this.profileData.imc = imc;
    this.saveProfile();

    const resultado = document.getElementById('imc-resultado');
    document.getElementById('imc-valor').textContent = imc;
    document.getElementById('imc-categoria').textContent = this.getIMCCategory(imc);
    resultado.style.display = 'block';
  }

  getIMCCategory(imc) {
    imc = parseFloat(imc);
    if (imc < 18.5) return 'Categoria: Abaixo do peso';
    if (imc < 25) return 'Categoria: Peso normal';
    if (imc < 30) return 'Categoria: Sobrepeso';
    return 'Categoria: Obesidade';
  }

  saveProfileData() {
    this.profileData.idade = document.getElementById('idade').value;
    this.profileData.sexo = document.getElementById('sexo').value;
    this.profileData.altura = document.getElementById('altura').value;
    this.profileData.metaPeso = document.getElementById('metaPeso').value;

    this.saveProfile();
    alert('Perfil guardado com sucesso!');
  }

  // === TEMA ===
  loadTheme() {
    const tema = localStorage.getItem('sportcare_theme') || 'light';
    document.documentElement.setAttribute('data-theme', tema);
    this.profileData.tema = tema;
    this.updateThemeButton();
  }

  toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('sportcare_theme', newTheme);
    this.profileData.tema = newTheme;
    this.saveProfile();
    this.updateThemeButton();
  }

  updateThemeButton() {
    const btn = document.getElementById('theme-toggle-btn');
    if (!btn) return;
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    btn.innerHTML = currentTheme === 'dark'
      ? '<i class="fa-solid fa-sun"></i>'
      : '<i class="fa-solid fa-moon"></i>';
  }

  // === TAMANHO DE FONTE ===
  loadFontSize() {
    const saved = localStorage.getItem('sportcare_fontSize') || '100';
    this.profileData.fontSize = parseInt(saved);
    this.applyFontSize(this.profileData.fontSize);
  }

  increaseFontSize() {
    if (this.profileData.fontSize < 150) {
      this.profileData.fontSize += 10;
      this.applyFontSize(this.profileData.fontSize);
      localStorage.setItem('sportcare_fontSize', this.profileData.fontSize);
      this.saveProfile();
    }
  }

  decreaseFontSize() {
    if (this.profileData.fontSize > 80) {
      this.profileData.fontSize -= 10;
      this.applyFontSize(this.profileData.fontSize);
      localStorage.setItem('sportcare_fontSize', this.profileData.fontSize);
      this.saveProfile();
    }
  }

  applyFontSize(percentage) {
    document.documentElement.style.fontSize = (16 * percentage / 100) + 'px';
  }

  attachEventListeners() {
    // Permitir fechar modal com ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.closeProfileModal();
    });
  }
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
  new ProfileSystem();
});
