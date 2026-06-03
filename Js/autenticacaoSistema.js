// ======== SISTEMA DE AUTENTICAÇÃO SIMPLIFICADO ========

// Chaves do localStorage
const USERS_KEY = 'sportcare_usuarios';
const SESSION_KEY = 'sportcare_sessao';

// ===== FUNÇÕES DE DADOS =====

// Guarda novo utilizador
function guardarUsuario(nome, username, email, senha, desporto, peso, altura, idade, genero) {
    // Obtém lista de utilizadores guardos
    let usuarios = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    
    // Verifica se username já existe
    if (usuarios.some(u => u.username === username)) {
        return { ok: false, msg: 'Username já existe!' };
    }
    
    // Verifica email
    if (!email.includes('@')) {
        return { ok: false, msg: 'Email inválido!' };
    }
    
    // Verifica senha
    if (senha.length < 6) {
        return { ok: false, msg: 'Senha deve ter 6+ caracteres!' };
    }
    
    // Cria novo utilizador
    const novoUser = {
        id: Date.now(),
        nome: nome,
        username: username,
        email: email,
        senha: senha,
        desporto: desporto,
        peso: peso,
        altura: altura,
        idade: idade,
        genero: genero
    };
    
    // Adiciona à lista e guarda
    usuarios.push(novoUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(usuarios));
    
    // Sincroniza dados com o perfil
    const profileData = {
        username: username,
        email: email,
        idade: idade || '',
        sexo: genero || '',
        altura: altura || '',
        metaPeso: peso || '',
        desporto: desporto || '',
        tema: 'light',
        fontSize: 100,
        joinDate: new Date().toLocaleDateString('pt-PT'),
        fotoPerfil: null,
        // Objetivos padrão
        objetivos: {
            agua: 2000, // ml por dia
            calorias: 2500,
            proteina: 150, // gramas
            pesoAlvo: peso ? parseInt(peso) - 5 : 0,
            treino: 150 // minutos por semana
        }
    };
    localStorage.setItem('sportcare_profile', JSON.stringify(profileData));
    
    return { ok: true, msg: 'Conta criada com sucesso!' };
}

// Verifica login
function fazerLogin(username, senha) {
    let usuarios = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    
    if (usuarios.length === 0) {
        return { ok: false, msg: 'Nenhuma conta registada!' };
    }
    
    // Procura utilizador
    const usuario = usuarios.find(u => 
        (u.username === username || u.email === username) && u.senha === senha
    );
    
    if (!usuario) {
        return { ok: false, msg: 'Username/Email ou senha incorretos!' };
    }
    
    // Cria sessão
    const sessionData = {
        id: usuario.id,
        nome: usuario.nome,
        username: usuario.username,
        email: usuario.email
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
    
    // Sincroniza dados com o perfil
    const profileData = {
        username: usuario.username,
        email: usuario.email,
        idade: usuario.idade || '',
        sexo: usuario.genero || '',
        altura: usuario.altura || '',
        metaPeso: usuario.peso || '',
        desporto: usuario.desporto || '',
        tema: 'light',
        fontSize: 100,
        joinDate: new Date().toLocaleDateString('pt-PT'),
        // Objetivos padrão
        objetivos: {
            agua: 2000, // ml por dia
            calorias: 2500,
            proteina: 150, // gramas
            pesoAlvo: usuario.peso ? parseInt(usuario.peso) - 5 : 0,
            treino: 150 // minutos por semana
        }
    };
    localStorage.setItem('sportcare_profile', JSON.stringify(profileData));
    
    return { ok: true, msg: 'Login realizado!', usuario: usuario };
}

// Verifica se está logado
function estaLogado() {
    return localStorage.getItem(SESSION_KEY) !== null;
}

// Obtém utilizador atual
function obterUsuarioLogado() {
    const sessao = localStorage.getItem(SESSION_KEY);
    return sessao ? JSON.parse(sessao) : null;
}

// Faz logout
function fazerLogout() {
    localStorage.removeItem(SESSION_KEY);
}
