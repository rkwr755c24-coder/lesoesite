// ======== SCRIPT DO FORMULÁRIO DE REGISTO SIMPLIFICADO ========

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formulario-registro');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            submeterRegisto();
        });
    }
});

// Submete o formulário
function submeterRegisto() {
    // Coleta dados
    const nome = document.getElementById('nome-completo').value.trim();
    const username = document.getElementById('nome-utilizador').value.trim();
    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value;
    const confirmSenha = document.getElementById('confirmar-senha').value;
    const desporto = document.getElementById('desporto').value.trim();
    const peso = document.getElementById('peso').value;
    const altura = document.getElementById('altura').value;
    const idade = document.getElementById('idade').value;
    const genero = document.getElementById('genero').value.trim();

    // Validações
    if (!nome || !username || !email || !senha || !confirmSenha) {
        mostrarMensagem('❌ Preencha todos os campos obrigatórios!', 'erro');
        return;
    }

    if (senha !== confirmSenha) {
        mostrarMensagem('❌ As senhas não coincidem!', 'erro');
        return;
    }

    // Tenta guardar utilizador
    const resultado = guardarUsuario(nome, username, email, senha, desporto, peso, altura, idade, genero);

    if (resultado.ok) {
        mostrarMensagem('✅ ' + resultado.msg, 'sucesso');
        document.getElementById('formulario-registro').reset();
        
        // Redireciona após 2 segundos
        setTimeout(() => {
            window.location.href = 'autenticaçao.html';
        }, 2000);
    } else {
        mostrarMensagem('❌ ' + resultado.msg, 'erro');
    }
}

// Mostra mensagens
function mostrarMensagem(texto, tipo) {
    const div = document.getElementById('mensagem-formulario');
    if (!div) return;

    div.textContent = texto;
    div.style.display = 'block';
    div.style.padding = '12px 16px';
    div.style.borderRadius = '8px';
    div.style.marginBottom = '15px';

    if (tipo === 'erro') {
        div.style.color = '#ef4444';
        div.style.backgroundColor = '#fef2f2';
    } else {
        div.style.color = '#22c55e';
        div.style.backgroundColor = '#f0fdf4';
    }

    // Auto-oculta após 5 segundos se for erro
    if (tipo === 'erro') {
        setTimeout(() => {
            div.style.display = 'none';
        }, 5000);
    }
}
