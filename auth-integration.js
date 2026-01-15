// Integração do sistema de autenticação com o aplicativo principal

// Função para atualizar initializeApp
function initializeAppWithAuth() {
    // Verificar se o usuário está logado
    const loggedUser = localStorage.getItem('bankAppUser');
    if (!loggedUser) {
        // Redirecionar para a página de login
        window.location.href = 'login.html';
        return;
    }
    
    // Carregar dados do usuário logado
    const userData = JSON.parse(loggedUser);
    appState.user.name = userData.name;
    appState.user.balance = userData.balance;
    appState.user.accountNumber = userData.accountNumber;
    appState.user.cpf = userData.cpf;
    appState.user.email = userData.email;
    appState.user.phone = userData.phone;
    
    // Carregar dados completos do usuário do banco de dados
    if (typeof authSystem !== 'undefined') {
        const fullUserData = authSystem.getUserData(userData.username);
        if (fullUserData) {
            appState.user.balance = fullUserData.balance;
            appState.creditCard = fullUserData.creditCard || appState.creditCard;
            appState.transactions = fullUserData.transactions || [];
            appState.investmentBoxes = fullUserData.investmentBoxes || [];
            appState.lottery = fullUserData.lottery || { bets: [] };
            appState.insurance = fullUserData.insurance || { home: null, car: null };
        }
    }
    
    // Aplicar tema salvo
    document.documentElement.setAttribute('data-theme', appState.theme);
    updateThemeIcon();
    
    // Atualizar informações do usuário
    updateUserInfo();
    updateBalance();
    updateCreditCardInfo();
    
    // Carregar dados salvos do localStorage
    loadFromLocalStorage();
}

// Função para salvar dados do usuário no sistema de autenticação
function saveUserDataToAuth() {
    const loggedUser = localStorage.getItem('bankAppUser');
    if (!loggedUser) return;
    
    const userData = JSON.parse(loggedUser);
    
    if (typeof authSystem !== 'undefined') {
        authSystem.saveUserData(userData.username, {
            balance: appState.user.balance,
            transactions: appState.transactions,
            investmentBoxes: appState.investmentBoxes,
            creditCard: appState.creditCard,
            lottery: appState.lottery,
            insurance: appState.insurance
        });
    }
}

// Substituir a função original de saveToLocalStorage
const originalSaveToLocalStorage = saveToLocalStorage;
function saveToLocalStorage() {
    const stateToSave = {
        user: appState.user,
        balance: appState.user.balance,
        transactions: appState.transactions,
        investmentBoxes: appState.investmentBoxes,
        creditCard: appState.creditCard,
        lottery: appState.lottery,
        insurance: appState.insurance
    };
    localStorage.setItem('bankAppState', JSON.stringify(stateToSave));
    
    // Também salvar no sistema de autenticação
    saveUserDataToAuth();
}

// Adicionar função de logout
function performLogout() {
    if (typeof authSystem !== 'undefined') {
        authSystem.logout();
    }
    window.location.href = 'login.html';
}

// Interceptar o evento de DOMContentLoaded para usar a função com autenticação
document.addEventListener('DOMContentLoaded', () => {
    // Substituir initializeApp pela versão com autenticação
    if (typeof initializeApp !== 'undefined') {
        // Salvar referência original
        window.originalInitializeApp = initializeApp;
        // Usar nova versão
        initializeAppWithAuth();
    }
}, { once: true });
