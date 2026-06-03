// ======== SCRIPT DE LOGIN SIMPLIFICADO ========

document.addEventListener('DOMContentLoaded', () => {
    configurarToggleSenha();
    
    const form = document.getElementById('form-autenticacao');
    if (form) {
        form.addEventListener('submit', realizarLogin);
    }
});

// Mostrar/ocultar senha
function configurarToggleSenha() {
    const toggle = document.getElementById('toggleSenha');
    const senha = document.getElementById('senha');

    if (toggle && senha) {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            if (senha.type === 'password') {
                senha.type = 'text';
                toggle.textContent = '👁️‍🗨️';
            } else {
                senha.type = 'password';
                toggle.textContent = '👁️';
            }
        });
    }
}

// Realiza o login
function realizarLogin(event) {
    event.preventDefault();

    const usuario = document.getElementById('usuario').value.trim();
    const senha = document.getElementById('senha').value;

    // Validação básica
    if (!usuario || !senha) {
        mostrarMsg('❌ Preencha username/email e senha!', 'erro');
        return;
    }

    // Tenta fazer login
    const resultado = fazerLogin(usuario, senha);

    if (resultado.ok) {
        mostrarMsg('✅ ' + resultado.msg, 'sucesso');
        
        // Redireciona após 1.5 segundos
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    } else {
        mostrarMsg('❌ ' + resultado.msg, 'erro');
    }
}

// Mostra mensagens
function mostrarMsg(texto, tipo) {
    const div = document.getElementById('mensagem-autenticacao');
    if (!div) return;

    div.textContent = texto;
    div.style.display = 'block';
    div.style.padding = '12px 16px';
    div.style.borderRadius = '8px';
    div.style.borderLeft = '4px solid';
    div.style.marginBottom = '15px';

    if (tipo === 'erro') {
        div.style.color = '#dc2626';
        div.style.backgroundColor = '#fee2e2';
        div.style.borderLeftColor = '#dc2626';
    } else {
        div.style.color = '#16a34a';
        div.style.backgroundColor = '#dcfce7';
        div.style.borderLeftColor = '#16a34a';
    }

    // Auto-oculta após 5 segundos se erro
    if (tipo === 'erro') {
        setTimeout(() => {
            div.style.display = 'none';
        }, 5000);
    }
}
