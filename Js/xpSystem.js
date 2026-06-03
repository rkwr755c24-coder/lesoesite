// Sistema simples de XP para o site (usa localStorage)
const XP_KEY = 'sportcare_xp_total';
const XP_LOG_KEY = 'sportcare_xp_log';

function getTotalXP(){
    return parseInt(localStorage.getItem(XP_KEY) || '0', 10);
}

function setTotalXP(xp){
    localStorage.setItem(XP_KEY, String(xp));
}

function addXP(xp, descricao){
    const total = getTotalXP() + Number(xp);
    setTotalXP(total);

    const log = getXPLog();
    log.push({ data: new Date().toLocaleString(), xp: Number(xp), desc: descricao });
    localStorage.setItem(XP_LOG_KEY, JSON.stringify(log));
}

function resetXP(){
    localStorage.removeItem(XP_KEY);
    localStorage.removeItem(XP_LOG_KEY);
}

function getXPLog(){
    return JSON.parse(localStorage.getItem(XP_LOG_KEY) || '[]');
}

function getLevel(xp){
    // Level formula simples: 100 XP por nível
    return Math.floor(xp / 100) + 1;
}

function getNextLevelXP(level){
    return level * 100;
}

// Exportar funções para uso global em páginas
window.getTotalXP = getTotalXP;
window.addXP = addXP;
window.resetXP = resetXP;
window.getXPLog = getXPLog;
window.getLevel = getLevel;
window.getNextLevelXP = getNextLevelXP;
