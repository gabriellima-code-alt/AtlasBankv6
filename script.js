// ========== Estado da Aplicação ==========
const appState = {
    user: {
        name: 'Usuário',
        balance: 5000.00,
        accountNumber: '12345-6',
        cpf: '123.456.789-00',
        email: 'usuario@email.com',
        phone: '(11) 98765-4321'
    },
    creditCard: {
        number: '**** **** **** 1234',
        limit: 5000.00,
        currentInvoice: 0.00,
        invoiceTransactions: [],
        dueDate: new Date(new Date().setDate(new Date().getDate() + 10))
    },
    transactions: [],
    selectedBoletos: [],
    selectedInvoices: [],
    investmentBoxes: [],
    theme: localStorage.getItem('theme') || 'light'
};

// ========== Inicialização ==========
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
    loadSampleData();
    // Inicializar ícones Lucide
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
});

function initializeApp() {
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

function loadFromLocalStorage() {
    const savedState = localStorage.getItem('bankAppState');
    if (savedState) {
        const parsed = JSON.parse(savedState);
        appState.user = { ...appState.user, ...parsed.user };
        appState.balance = parsed.balance || appState.user.balance;
        appState.transactions = parsed.transactions || [];
        appState.investmentBoxes = parsed.investmentBoxes || [];
        appState.creditCard = { ...appState.creditCard, ...parsed.creditCard };
        
        updateUserInfo();
        updateBalance();
        renderTransactions();
        renderInvestmentBoxes();
        updateInvestmentSummary();
        updateCreditCardInfo();
    }
}

function saveToLocalStorage() {
    const stateToSave = {
        user: appState.user,
        balance: appState.user.balance,
        transactions: appState.transactions,
        investmentBoxes: appState.investmentBoxes,
        creditCard: appState.creditCard
    };
    
    // Salvar com IndexedDB + localStorage como backup
    if (typeof saveAllData !== 'undefined') {
        saveAllData(stateToSave).catch(error => {
            console.error('Erro ao salvar dados:', error);
            localStorage.setItem('bankAppState', JSON.stringify(stateToSave));
        });
    } else {
        localStorage.setItem('bankAppState', JSON.stringify(stateToSave));
    }
}

function loadSampleData() {
    if (appState.transactions.length === 0) {
        appState.transactions = [
            {
                id: 1,
                type: 'PIX Recebido',
                description: 'João Silva',
                value: 250.00,
                date: new Date(),
                icon: 'arrow-right-left'
            },
            {
                id: 2,
                type: 'Transferência',
                description: 'Pagamento de conta',
                value: -150.00,
                date: new Date(Date.now() - 86400000),
                icon: 'repeat'
            },
            {
                id: 3,
                type: 'Recarga',
                description: 'Recarga Vivo',
                value: -30.00,
                date: new Date(Date.now() - 172800000),
                icon: 'smartphone'
            },
            {
                id: 4,
                type: 'PIX Enviado',
                description: 'Maria Santos',
                value: -500.00,
                date: new Date(Date.now() - 259200000),
                icon: 'arrow-right-left'
            },
            {
                id: 5,
                type: 'Depósito',
                description: 'Salário',
                value: 3500.00,
                date: new Date(Date.now() - 345600000),
                icon: 'trending-up'
            }
        ];
        renderTransactions();
    }
    
    if (appState.investmentBoxes.length === 0) {
        appState.investmentBoxes = [
            {
                id: 1,
                name: 'CDB Banco XYZ',
                type: 'renda-fixa',
                amount: 5000.00,
                rate: 10.5,
                maturityDate: new Date(Date.now() + 15552000000),
                purchaseDate: new Date(Date.now() - 2592000000)
            },
            {
                id: 2,
                name: 'Fundo Multimercado',
                type: 'renda-variavel',
                amount: 3000.00,
                rate: 8.2,
                currentValue: 3246.00,
                purchaseDate: new Date(Date.now() - 5184000000)
            },
            {
                id: 3,
                name: 'Tesouro Direto IPCA+',
                type: 'renda-fixa',
                amount: 2000.00,
                rate: 6.5,
                maturityDate: new Date(Date.now() + 31104000000),
                purchaseDate: new Date(Date.now() - 7776000000)
            }
        ];
    }
    
    if (appState.lottery && appState.lottery.bets && appState.lottery.bets.length === 0) {
        appState.lottery.bets = [
            {
                type: 'Mega-Sena',
                numbers: [5, 12, 23, 34, 45, 56],
                value: 5.00,
                date: new Date(Date.now() - 86400000)
            },
            {
                type: 'Lotofácil',
                numbers: [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 24, 25],
                value: 3.00,
                date: new Date(Date.now() - 172800000)
            },
            {
                type: 'Quina',
                numbers: [10, 20, 30, 40, 50],
                value: 2.50,
                date: new Date(Date.now() - 259200000)
            }
        ];
    }
    
    if (!appState.fgts) {
        appState.fgts = {
            balance: 8500.00,
            lastUpdate: new Date(Date.now() - 2592000000),
            withdrawals: [
                {
                    date: new Date(Date.now() - 7776000000),
                    amount: 2000.00,
                    reason: 'Saque aniversariante'
                },
                {
                    date: new Date(Date.now() - 15552000000),
                    amount: 1500.00,
                    reason: 'Saque por demissão'
                }
            ]
        };
    }
}

// ========== Event Listeners ==========
function setupEventListeners() {
    // Navegação
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => handleNavigation(item));
    });
    
    document.querySelectorAll('.action-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.dataset.action;
            navigateToSection(action);
        });
    });
    
    // Mobile menu
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    
    mobileMenuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
        sidebarOverlay.classList.toggle('active');
    });
    
    sidebarOverlay.addEventListener('click', () => {
        sidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
    });
    
    // Fechar menu ao clicar em um item (mobile)
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
                sidebarOverlay.classList.remove('active');
            }
        });
    });
    
    // Tema
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
    
    // Saldo
    document.getElementById('toggle-balance').addEventListener('click', toggleBalanceVisibility);
    
    // User info - abrir configurações
    document.getElementById('user-info-btn').addEventListener('click', openSettings);
    
    // Settings modal
    document.getElementById('settings-modal-close').addEventListener('click', closeSettings);
    document.getElementById('change-name-btn').addEventListener('click', changeName);
    document.getElementById('logout-from-settings').addEventListener('click', logout);
    
    // Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => handleTabSwitch(btn));
    });
    
    // Formulários
    document.getElementById('pix-form').addEventListener('submit', handlePixTransfer);
    document.getElementById('transfer-form').addEventListener('submit', handleTransfer);
    document.getElementById('boleto-form').addEventListener('submit', handleBoletoPayment);
    document.getElementById('loan-form').addEventListener('submit', handleLoanRequest);
    document.getElementById('validate-boleto').addEventListener('click', validateBoleto);
    document.getElementById('add-boleto-list').addEventListener('click', addBoletoToList);
    document.getElementById('pay-multiple-boletos').addEventListener('click', handleMultipleBoletoPayment);
    document.getElementById('create-box-form').addEventListener('submit', handleCreateBox);
    document.getElementById('recharge-form').addEventListener('submit', handleRecharge);
    
    // Botões especiais
    document.getElementById('generate-qr').addEventListener('click', generateQRCode);
    document.getElementById('validate-boleto').addEventListener('click', validateBoleto);
    document.getElementById('simulate-loan').addEventListener('click', simulateLoan);
    document.getElementById('pay-invoice').addEventListener('click', payInvoice);
    document.getElementById('pay-selected-invoices').addEventListener('click', handleMultipleInvoicePayment);
    
    // Botões de valor de recarga
    document.querySelectorAll('.value-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.value-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById('recharge-value').value = btn.dataset.value;
        });
    });
    
    // Modal
    document.getElementById('modal-confirm').addEventListener('click', closeModal);
    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('modal').addEventListener('click', (e) => {
        if (e.target.id === 'modal') closeModal();
    });
}

// ========== Navegação ==========
function handleNavigation(item) {
    const section = item.dataset.section;
    navigateToSection(section);
}

function navigateToSection(section) {
    // Atualizar nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.section === section) {
            item.classList.add('active');
        }
    });
    
    // Atualizar seções
    document.querySelectorAll('.section').forEach(sec => {
        sec.classList.remove('active');
    });
    document.getElementById(section).classList.add('active');
}

function handleTabSwitch(btn) {
    const tabId = btn.dataset.tab;
    const parent = btn.closest('.form-card');
    
    // Atualizar botões
    parent.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    // Atualizar conteúdo
    parent.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    parent.querySelector(`#${tabId}`).classList.add('active');
}

// ========== Tema ==========
function toggleTheme() {
    appState.theme = appState.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', appState.theme);
    localStorage.setItem('theme', appState.theme);
    updateThemeIcon();
}

function updateThemeIcon() {
    const icon = document.getElementById('theme-icon');
    if (icon) {
        const iconName = appState.theme === 'light' ? 'moon' : 'sun';
        icon.setAttribute('data-lucide', iconName);
        if (typeof lucide !== 'undefined') lucide.createIcons();
    }
}

// ========== Configurações ==========
function openSettings() {
    document.getElementById('settings-current-name').textContent = appState.user.name;
    document.getElementById('settings-modal').classList.add('active');
}

function closeSettings() {
    document.getElementById('settings-modal').classList.remove('active');
}

function changeName() {
    const newName = prompt('Digite seu novo nome:', appState.user.name);
    if (newName && newName.trim() !== '') {
        appState.user.name = newName.trim();
        updateUserInfo();
        saveToLocalStorage();
        document.getElementById('settings-current-name').textContent = appState.user.name;
        showModal('success', 'Nome Alterado!', `Seu nome foi alterado para "${appState.user.name}".`);
    }
}

// ========== Logout ==========
function logout() {
    if (confirm('Tem certeza que deseja sair da conta?')) {
        localStorage.removeItem('bankAppUser');
        localStorage.removeItem('bankAppState');
        window.location.href = 'login.html';
    }
}

// ========== Informações do Usuário ==========
function updateUserInfo() {
    const firstName = appState.user.name.split(' ')[0];
    const initial = appState.user.name.charAt(0).toUpperCase();
    
    document.getElementById('user-name').textContent = firstName;
    document.getElementById('welcome-name').textContent = firstName;
    document.getElementById('user-avatar').textContent = initial;
    document.getElementById('account-number').textContent = appState.user.accountNumber;
    document.getElementById('pix-cpf').textContent = appState.user.cpf;
    document.getElementById('pix-email').textContent = appState.user.email;
    document.getElementById('pix-phone').textContent = appState.user.phone;
    document.getElementById('card-holder-name').textContent = appState.user.name.toUpperCase();
}

// ========== Saldo ==========
let balanceVisible = false;

function updateBalance() {
    const balanceDisplay = document.getElementById('balance-display');
    if (balanceVisible) {
        balanceDisplay.textContent = formatCurrency(appState.user.balance);
    } else {
        balanceDisplay.textContent = 'R$ ••••••';
    }
}

function toggleBalanceVisibility() {
    balanceVisible = !balanceVisible;
    updateBalance();
    const icon = document.getElementById('balance-eye-icon');
    if (icon) {
        const iconName = balanceVisible ? 'eye' : 'eye-off';
        icon.setAttribute('data-lucide', iconName);
        if (typeof lucide !== 'undefined') lucide.createIcons();
    }
}

// ========== Transações ==========
function addTransaction(type, description, value, icon = 'coins') {
    const transaction = {
        id: Date.now(),
        type,
        description,
        value,
        date: new Date(),
        icon
    };
    
    appState.transactions.unshift(transaction);
    if (appState.transactions.length > 10) {
        appState.transactions = appState.transactions.slice(0, 10);
    }
    
    renderTransactions();
    saveToLocalStorage();
}

function renderTransactions() {
    const container = document.getElementById('transactions-list');
    
    if (appState.transactions.length === 0) {
        container.innerHTML = '<p class="empty-state">Nenhuma transação recente</p>';
        return;
    }
    
    container.innerHTML = appState.transactions.map(t => `
        <div class="transaction-item">
            <div class="transaction-info">
                <div class="transaction-icon"><i data-lucide="${t.icon}"></i></div>
                <div class="transaction-details">
                    <h4>${t.type}</h4>
                    <p>${t.description}</p>
                </div>
            </div>
            <div class="transaction-value ${t.value >= 0 ? 'positive' : 'negative'}">
                ${formatCurrency(t.value)}
            </div>
        </div>
    `).join('');
    
    // Reinicializar ícones Lucide após renderizar
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// ========== PIX ==========
function handlePixTransfer(e) {
    e.preventDefault();
    
    const keyType = document.getElementById('pix-key-type').value;
    const key = document.getElementById('pix-key').value;
    const value = parseFloat(document.getElementById('pix-value').value);
    const description = document.getElementById('pix-description').value || 'PIX';
    
    if (value > appState.user.balance) {
        showModal('error', 'Saldo Insuficiente', 'Você não tem saldo suficiente para esta transação.');
        return;
    }
    
    appState.user.balance -= value;
    updateBalance();
    addTransaction('PIX Enviado', `${description} - ${key}`, -value, 'arrow-right-left');
    
    showModal('success', 'PIX Realizado!', `PIX de ${formatCurrency(value)} enviado com sucesso!`);
    e.target.reset();
    saveToLocalStorage();
}

function generateQRCode() {
    const container = document.getElementById('qr-code-container');
    container.classList.remove('hidden');
    showModal('success', 'QR Code Gerado!', 'Compartilhe o QR Code para receber pagamentos.');
}

// ========== Transferência ==========
function handleTransfer(e) {
    e.preventDefault();
    
    const bank = document.getElementById('transfer-bank').value;
    const name = document.getElementById('transfer-name').value;
    const value = parseFloat(document.getElementById('transfer-value').value);
    const description = document.getElementById('transfer-description').value || 'Transferência';
    
    if (value > appState.user.balance) {
        showModal('error', 'Saldo Insuficiente', 'Você não tem saldo suficiente para esta transação.');
        return;
    }
    
    appState.user.balance -= value;
    updateBalance();
    addTransaction('Transferência', `${description} - ${name}`, -value, 'repeat');
    
    showModal('success', 'Transferência Realizada!', `Transferência de ${formatCurrency(value)} realizada com sucesso!`);
    e.target.reset();
    saveToLocalStorage();
}

// ========== Boleto ==========
function validateBoleto() {
    const code = document.getElementById('boleto-code').value;
    
    if (code.length < 10) {
        showModal('error', 'Código Inválido', 'Por favor, insira um código de barras válido.');
        return;
    }
    
    // Simular validação
    const randomValue = (Math.random() * 500 + 50).toFixed(2);
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + Math.floor(Math.random() * 10));
    
    document.getElementById('boleto-beneficiary').textContent = 'Empresa Exemplo LTDA';
    document.getElementById('boleto-value').textContent = formatCurrency(parseFloat(randomValue));
    document.getElementById('boleto-due').textContent = dueDate.toLocaleDateString('pt-BR');
    
    document.getElementById('boleto-details').classList.remove('hidden');
}

function handleBoletoPayment(e) {
    e.preventDefault();
    
    const beneficiary = document.getElementById('boleto-beneficiary').textContent;
    const valueText = document.getElementById('boleto-value').textContent;
    const value = parseFloat(valueText.replace('R$', '').replace('.', '').replace(',', '.').trim());
    
    if (value > appState.user.balance) {
        showModal('error', 'Saldo Insuficiente', 'Você não tem saldo suficiente para pagar este boleto.');
        return;
    }
    
    appState.user.balance -= value;
    updateBalance();
    addTransaction('Boleto Pago', beneficiary, -value, 'file-text');
    
    showModal('success', 'Boleto Pago!', `Boleto de ${formatCurrency(value)} pago com sucesso!`);
    document.getElementById('boleto-form').reset();
    document.getElementById('boleto-details').classList.add('hidden');
    saveToLocalStorage();
}

function addBoletoToList() {
    const beneficiary = document.getElementById('boleto-beneficiary').textContent;
    const valueText = document.getElementById('boleto-value').textContent;
    const value = parseFloat(valueText.replace('R$', '').replace('.', '').replace(',', '.').trim());
    const dueDate = document.getElementById('boleto-due').textContent;
    
    const newBoleto = {
        id: Date.now(),
        beneficiary,
        value,
        dueDate
    };
    
    appState.selectedBoletos.push(newBoleto);
    renderBoletoList();
    
    document.getElementById('boleto-form').reset();
    document.getElementById('boleto-details').classList.add('hidden');
    saveToLocalStorage();
}

function renderBoletoList() {
    const listContainer = document.getElementById('boleto-list');
    const summaryContainer = document.getElementById('boleto-summary');
    const totalValueEl = document.getElementById('boleto-total-value');
    
    if (appState.selectedBoletos.length === 0) {
        listContainer.innerHTML = '<p class="empty-state">Nenhum boleto adicionado</p>';
        summaryContainer.classList.add('hidden');
        return;
    }
    
    summaryContainer.classList.remove('hidden');
    
    let total = 0;
    listContainer.innerHTML = appState.selectedBoletos.map(boleto => {
        total += boleto.value;
        return `
            <div class="transaction-item">
                <div class="transaction-icon">
                    <i data-lucide="file-text"></i>
                </div>
                <div class="transaction-details">
                    <span class="transaction-title">${boleto.beneficiary}</span>
                    <span class="transaction-date">Vencimento: ${boleto.dueDate}</span>
                </div>
                <div class="transaction-value negative">
                    ${formatCurrency(boleto.value)}
                </div>
                <button class="remove-btn" onclick="removeBoleto(${boleto.id})">
                    <i data-lucide="trash-2"></i>
                </button>
            </div>
        `;
    }).join('');
    
    totalValueEl.textContent = formatCurrency(total);
    
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

function removeBoleto(id) {
    appState.selectedBoletos = appState.selectedBoletos.filter(b => b.id !== id);
    renderBoletoList();
    saveToLocalStorage();
}

function handleMultipleBoletoPayment() {
    const total = appState.selectedBoletos.reduce((acc, b) => acc + b.value, 0);
    
    if (total > appState.user.balance) {
        showModal('error', 'Saldo Insuficiente', 'Você não tem saldo suficiente para pagar todos os boletos selecionados.');
        return;
    }
    
    appState.user.balance -= total;
    
    appState.selectedBoletos.forEach(boleto => {
        addTransaction('Boleto Pago (Lote)', boleto.beneficiary, -boleto.value, 'file-text');
    });
    
    const count = appState.selectedBoletos.length;
    appState.selectedBoletos = [];
    
    updateBalance();
    renderBoletoList();
    showModal('success', 'Pagamento Concluído!', `${count} boletos pagos com sucesso no valor total de ${formatCurrency(total)}.`);
    saveToLocalStorage();
}

// ========== Empréstimo ==========
function simulateLoan() {
    const amount = parseFloat(document.getElementById('loan-amount').value);
    const installments = parseInt(document.getElementById('loan-installments').value);
    const rate = 0.0199; // 1.99% a.m.
    
    if (!amount || amount < 100) {
        showModal('error', 'Valor Inválido', 'O valor mínimo para empréstimo é R$ 100,00.');
        return;
    }
    
    // Cálculo de juros compostos
    const installmentValue = (amount * Math.pow(1 + rate, installments) * rate) / (Math.pow(1 + rate, installments) - 1);
    const total = installmentValue * installments;
    
    document.getElementById('sim-amount').textContent = formatCurrency(amount);
    document.getElementById('sim-rate').textContent = '1,99% a.m.';
    document.getElementById('sim-installments').textContent = `${installments}x`;
    document.getElementById('sim-installment-value').textContent = formatCurrency(installmentValue);
    document.getElementById('sim-total').textContent = formatCurrency(total);
    
    document.getElementById('loan-simulation').classList.remove('hidden');
}

function handleLoanRequest(e) {
    e.preventDefault();
    
    const amountText = document.getElementById('sim-amount').textContent;
    const amount = parseFloat(amountText.replace('R$', '').replace('.', '').replace(',', '.').trim());
    
    appState.user.balance += amount;
    updateBalance();
    addTransaction('Empréstimo Aprovado', 'Crédito em conta', amount, 'banknote');
    
    showModal('success', 'Empréstimo Aprovado!', `Empréstimo de ${formatCurrency(amount)} aprovado e creditado em sua conta!`);
    document.getElementById('loan-form').reset();
    document.getElementById('loan-simulation').classList.add('hidden');
    saveToLocalStorage();
}

// ========== Investimentos ==========
function handleCreateBox(e) {
    e.preventDefault();
    
    const name = document.getElementById('box-name').value;
    const initialValue = parseFloat(document.getElementById('box-initial-value').value);
    const goal = parseFloat(document.getElementById('box-goal').value);
    
    if (initialValue > appState.user.balance) {
        showModal('error', 'Saldo Insuficiente', 'Você não tem saldo suficiente para criar esta caixinha.');
        return;
    }
    
    const box = {
        id: Date.now(),
        name,
        value: initialValue,
        goal,
        createdAt: new Date()
    };
    
    appState.user.balance -= initialValue;
    appState.investmentBoxes.push(box);
    
    updateBalance();
    renderInvestmentBoxes();
    updateInvestmentSummary();
    addTransaction('Investimento', `Caixinha: ${name}`, -initialValue, 'trending-up');
    
    showModal('success', 'Caixinha Criada!', `Caixinha "${name}" criada com sucesso!`);
    e.target.reset();
    saveToLocalStorage();
}

function renderInvestmentBoxes() {
    const container = document.getElementById('boxes-list');
    
    if (appState.investmentBoxes.length === 0) {
        container.innerHTML = '<p class="empty-state">Você ainda não tem caixinhas de investimento</p>';
        return;
    }
    
    container.innerHTML = appState.investmentBoxes.map(box => {
        const progress = Math.min((box.value / box.goal) * 100, 100);
        const earnings = box.value * 0.05; // 5% de rendimento simulado
        
        return `
            <div class="investment-box">
                <div class="box-header">
                    <span class="box-name">${box.name}</span>
                    <button class="box-remove" onclick="deleteBox(${box.id})">✕</button>
                </div>
                <div class="box-details">
                    <div class="box-detail-item">
                        <span class="box-detail-label">Valor Atual</span>
                        <span class="box-detail-value">${formatCurrency(box.value)}</span>
                    </div>
                    <div class="box-detail-item">
                        <span class="box-detail-label">Meta</span>
                        <span class="box-detail-value">${formatCurrency(box.goal)}</span>
                    </div>
                    <div class="box-detail-item">
                        <span class="box-detail-label">Progresso</span>
                        <span class="box-detail-value">${progress.toFixed(1)}%</span>
                    </div>
                    <div class="box-detail-item">
                        <span class="box-detail-label">Rendimento</span>
                        <span class="box-detail-value">${formatCurrency(earnings)}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function updateInvestmentSummary() {
    const totalInvested = appState.investmentBoxes.reduce((sum, box) => sum + box.value, 0);
    const totalEarnings = totalInvested * 0.05; // 5% de rendimento simulado
    
    document.getElementById('total-invested').textContent = formatCurrency(totalInvested);
    document.getElementById('total-earnings').textContent = formatCurrency(totalEarnings);
}

function deleteBox(boxId) {
    const box = appState.investmentBoxes.find(b => b.id === boxId);
    if (!box) return;
    
    if (!confirm(`Deseja realmente excluir a caixinha "${box.name}"? O valor será devolvido à sua conta.`)) {
        return;
    }
    
    appState.user.balance += box.value;
    appState.investmentBoxes = appState.investmentBoxes.filter(b => b.id !== boxId);
    
    updateBalance();
    renderInvestmentBoxes();
    updateInvestmentSummary();
    addTransaction('Resgate', `Caixinha ${box.name} excluída`, box.value, 'trending-up');
    
    showModal('success', 'Caixinha Excluída!', `Caixinha "${box.name}" excluída e ${formatCurrency(box.value)} devolvido à sua conta.`);
    saveToLocalStorage();
}

// ========== Recarga ==========
function handleRecharge(e) {
    e.preventDefault();
    
    const operator = document.getElementById('recharge-operator').value;
    const phone = document.getElementById('recharge-phone').value;
    const value = parseFloat(document.getElementById('recharge-value').value);
    
    if (value > appState.user.balance) {
        showModal('error', 'Saldo Insuficiente', 'Você não tem saldo suficiente para esta recarga.');
        return;
    }
    
    appState.user.balance -= value;
    updateBalance();
    addTransaction('Recarga', `${operator.toUpperCase()} - ${phone}`, -value, 'smartphone');
    
    showModal('success', 'Recarga Realizada!', `Recarga de ${formatCurrency(value)} realizada com sucesso!`);
    e.target.reset();
    document.querySelectorAll('.value-btn').forEach(b => b.classList.remove('active'));
    saveToLocalStorage();
}

// ========== Cartão de Crédito ==========
function updateCreditCardInfo() {
    document.getElementById('current-invoice').textContent = formatCurrency(appState.creditCard.currentInvoice);
    document.getElementById('invoice-due-date').textContent = appState.creditCard.dueDate.toLocaleDateString('pt-BR');
    document.getElementById('available-limit').textContent = formatCurrency(appState.creditCard.limit - appState.creditCard.currentInvoice);
    
    const transactionsContainer = document.getElementById('invoice-transactions');
    
    if (appState.creditCard.invoiceTransactions.length === 0) {
        transactionsContainer.innerHTML = '<p class="empty-state">Nenhuma transação neste mês</p>';
        return;
    }
    
    transactionsContainer.innerHTML = appState.creditCard.invoiceTransactions.map(t => {
        const isSelected = appState.selectedInvoices.includes(t.id);
        return `
            <div class="transaction-item selectable ${isSelected ? 'selected' : ''}" onclick="toggleInvoiceSelection(${t.id})">
                <div class="transaction-icon">
                    <i data-lucide="${isSelected ? 'check-circle' : 'shopping-cart'}"></i>
                </div>
                <div class="transaction-details">
                    <span class="transaction-title">${t.description}</span>
                    <span class="transaction-date">${new Date(t.date).toLocaleDateString('pt-BR')}</span>
                </div>
                <div class="transaction-value negative">
                    ${formatCurrency(t.value)}
                </div>
            </div>
        `;
    }).join('');
    
    renderInvoiceSummary();
    
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

function toggleInvoiceSelection(id) {
    const index = appState.selectedInvoices.indexOf(id);
    if (index === -1) {
        appState.selectedInvoices.push(id);
    } else {
        appState.selectedInvoices.splice(index, 1);
    }
    updateCreditCardInfo();
}

function renderInvoiceSummary() {
    const summaryContainer = document.getElementById('invoice-summary');
    const totalValueEl = document.getElementById('invoice-total-value');
    
    if (appState.selectedInvoices.length === 0) {
        summaryContainer.classList.add('hidden');
        return;
    }
    
    summaryContainer.classList.remove('hidden');
    
    const total = appState.creditCard.invoiceTransactions
        .filter(t => appState.selectedInvoices.includes(t.id))
        .reduce((acc, t) => acc + t.value, 0);
        
    totalValueEl.textContent = formatCurrency(total);
}

function handleMultipleInvoicePayment() {
    const selectedTransactions = appState.creditCard.invoiceTransactions
        .filter(t => appState.selectedInvoices.includes(t.id));
        
    const total = selectedTransactions.reduce((acc, t) => acc + t.value, 0);
    
    if (total > appState.user.balance) {
        showModal('error', 'Saldo Insuficiente', 'Você não tem saldo suficiente para pagar as transações selecionadas.');
        return;
    }
    
    appState.user.balance -= total;
    appState.creditCard.currentInvoice -= total;
    
    // Remover transações pagas da fatura
    appState.creditCard.invoiceTransactions = appState.creditCard.invoiceTransactions
        .filter(t => !appState.selectedInvoices.includes(t.id));
    
    const count = appState.selectedInvoices.length;
    appState.selectedInvoices = [];
    
    updateBalance();
    updateCreditCardInfo();
    addTransaction('Pagamento Fatura (Parcial)', `${count} itens pagos`, -total, 'credit-card');
    
    showModal('success', 'Pagamento Concluído!', `${count} itens da fatura pagos com sucesso no valor total de ${formatCurrency(total)}.`);
    saveToLocalStorage();
}

function payInvoice() {
    const invoiceValue = appState.creditCard.currentInvoice;
    
    if (invoiceValue === 0) {
        showModal('error', 'Sem Fatura', 'Você não tem fatura para pagar neste momento.');
        return;
    }
    
    if (invoiceValue > appState.user.balance) {
        showModal('error', 'Saldo Insuficiente', 'Você não tem saldo suficiente para pagar a fatura.');
        return;
    }
    
    appState.user.balance -= invoiceValue;
    appState.creditCard.currentInvoice = 0;
    appState.creditCard.invoiceTransactions = [];
    
    updateBalance();
    updateCreditCardInfo();
    addTransaction('Pagamento Fatura', 'Cartão de Crédito', -invoiceValue, 'credit-card');
    
    showModal('success', 'Fatura Paga!', `Fatura de ${formatCurrency(invoiceValue)} paga com sucesso!`);
    saveToLocalStorage();
}

// ========== Modal ==========
function showModal(type, title, message) {
    const modal = document.getElementById('modal');
    const icon = document.getElementById('modal-icon');
    const titleEl = document.getElementById('modal-title');
    const messageEl = document.getElementById('modal-message');
    
    icon.textContent = type === 'success' ? '✓' : '✕';
    icon.className = `modal-icon ${type}`;
    titleEl.textContent = title;
    messageEl.textContent = message;
    
    modal.classList.add('active');
}

function closeModal() {
    document.getElementById('modal').classList.remove('active');
}

// ========== Utilitários ==========
function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

// Expor funções globalmente para uso em onclick
window.deleteBox = deleteBox;

// ========== Investimentos - Renda Fixa ==========
const rendaFixaProducts = [
    { id: 1, name: 'CDB Liquidez Diária', type: 'CDB', rate: 100, minValue: 100, liquidity: 'Diária', risk: 'Baixo' },
    { id: 2, name: 'CDB 12 meses', type: 'CDB', rate: 115, minValue: 1000, liquidity: '12 meses', risk: 'Baixo' },
    { id: 3, name: 'LCI 24 meses', type: 'LCI', rate: 95, minValue: 5000, liquidity: '24 meses', risk: 'Baixo' },
    { id: 4, name: 'LCA 18 meses', type: 'LCA', rate: 98, minValue: 3000, liquidity: '18 meses', risk: 'Baixo' },
    { id: 5, name: 'Tesouro Selic', type: 'Tesouro', rate: 100, minValue: 50, liquidity: 'Diária', risk: 'Muito Baixo' },
    { id: 6, name: 'Tesouro Prefixado 2027', type: 'Tesouro', rate: 11.5, minValue: 50, liquidity: '2027', risk: 'Baixo' },
    { id: 7, name: 'Tesouro IPCA+ 2029', type: 'Tesouro', rate: 6.2, minValue: 50, liquidity: '2029', risk: 'Baixo' }
];

const rendaVariavelProducts = [
    { id: 1, name: 'Fundo Multimercado Premium', type: 'Fundo', rate: 15.5, minValue: 5000, risk: 'Médio' },
    { id: 2, name: 'FII Shopping Centers', type: 'FII', rate: 8.2, minValue: 1000, risk: 'Médio' },
    { id: 3, name: 'FII Logística', type: 'FII', rate: 9.1, minValue: 1000, risk: 'Médio' },
    { id: 4, name: 'ETF BOVA11', type: 'ETF', rate: 12.3, minValue: 100, risk: 'Médio' },
    { id: 5, name: 'ETF SMAL11', type: 'ETF', rate: 18.7, minValue: 100, risk: 'Alto' },
    { id: 6, name: 'Fundo Ações Brasil', type: 'Fundo', rate: 22.4, minValue: 3000, risk: 'Alto' }
];

function renderRendaFixa() {
    const container = document.getElementById('renda-fixa-list');
    container.innerHTML = rendaFixaProducts.map(product => `
        <div class="investment-product-card">
            <div class="product-header">
                <h4>${product.name}</h4>
                <span class="product-type">${product.type}</span>
            </div>
            <div class="product-info">
                <div class="info-item">
                    <span class="info-label">Rentabilidade:</span>
                    <span class="info-value">${product.rate}% ${product.type === 'Tesouro' && product.rate > 20 ? 'a.a.' : 'do CDI'}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Valor Mínimo:</span>
                    <span class="info-value">${formatCurrency(product.minValue)}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Liquidez:</span>
                    <span class="info-value">${product.liquidity}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Risco:</span>
                    <span class="info-value risk-${product.risk.toLowerCase()}">${product.risk}</span>
                </div>
            </div>
            <button class="btn btn-primary btn-sm" onclick="investInProduct('${product.name}', ${product.minValue})">Investir</button>
        </div>
    `).join('');
}

function renderRendaVariavel() {
    const container = document.getElementById('renda-variavel-list');
    container.innerHTML = rendaVariavelProducts.map(product => `
        <div class="investment-product-card">
            <div class="product-header">
                <h4>${product.name}</h4>
                <span class="product-type">${product.type}</span>
            </div>
            <div class="product-info">
                <div class="info-item">
                    <span class="info-label">Rentabilidade (12m):</span>
                    <span class="info-value">${product.rate}%</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Valor Mínimo:</span>
                    <span class="info-value">${formatCurrency(product.minValue)}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Risco:</span>
                    <span class="info-value risk-${product.risk.toLowerCase()}">${product.risk}</span>
                </div>
            </div>
            <button class="btn btn-primary btn-sm" onclick="investInProduct('${product.name}', ${product.minValue})">Investir</button>
        </div>
    `).join('');
}

function investInProduct(productName, minValue) {
    if (appState.user.balance < minValue) {
        showModal('error', 'Saldo Insuficiente', `Você precisa de pelo menos ${formatCurrency(minValue)} para investir neste produto.`);
        return;
    }
    
    const value = prompt(`Digite o valor a investir em ${productName} (mínimo ${formatCurrency(minValue)}):`);
    if (value && parseFloat(value) >= minValue) {
        const amount = parseFloat(value);
        if (amount <= appState.user.balance) {
            appState.user.balance -= amount;
            updateBalance();
            addTransaction('Investimento', productName, -amount, 'trending-up');
            showModal('success', 'Investimento Realizado', `Você investiu ${formatCurrency(amount)} em ${productName}.`);
            saveToLocalStorage();
        } else {
            showModal('error', 'Saldo Insuficiente', 'Você não tem saldo suficiente para este investimento.');
        }
    }
}

// ========== Ações ==========
const stocksData = [
    { symbol: 'PETR4', name: 'Petrobras PN', price: 38.45, change: 2.3 },
    { symbol: 'VALE3', name: 'Vale ON', price: 65.20, change: -1.2 },
    { symbol: 'ITUB4', name: 'Itaú Unibanco PN', price: 28.90, change: 0.8 },
    { symbol: 'BBDC4', name: 'Bradesco PN', price: 14.35, change: 1.5 },
    { symbol: 'ABEV3', name: 'Ambev ON', price: 12.80, change: -0.5 },
    { symbol: 'WEGE3', name: 'WEG ON', price: 42.15, change: 3.2 },
    { symbol: 'RENT3', name: 'Localiza ON', price: 58.90, change: -2.1 },
    { symbol: 'MGLU3', name: 'Magazine Luiza ON', price: 3.45, change: 5.8 }
];

let stockChart = null;
let selectedStock = null;

function renderStocks() {
    const container = document.getElementById('acoes-list');
    container.innerHTML = stocksData.map(stock => {
        const changeClass = stock.change >= 0 ? 'positive' : 'negative';
        const changeIcon = stock.change >= 0 ? '▲' : '▼';
        return `
            <div class="stock-card" onclick="selectStock('${stock.symbol}')">
                <div class="stock-header">
                    <div>
                        <h4>${stock.symbol}</h4>
                        <p class="stock-name">${stock.name}</p>
                    </div>
                    <div class="stock-price">
                        <div class="price">${formatCurrency(stock.price)}</div>
                        <div class="change ${changeClass}">${changeIcon} ${Math.abs(stock.change)}%</div>
                    </div>
                </div>
                <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); buyStock('${stock.symbol}', ${stock.price})">Comprar</button>
            </div>
        `;
    }).join('');
}

function selectStock(symbol) {
    selectedStock = stocksData.find(s => s.symbol === symbol);
    if (selectedStock) {
        renderStockChart(selectedStock);
    }
}

function renderStockChart(stock) {
    const ctx = document.getElementById('stock-chart');
    if (!ctx) return;
    
    // Gerar dados históricos simulados
    const days = 30;
    const basePrice = stock.price;
    const data = [];
    const labels = [];
    
    for (let i = days; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        labels.push(date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }));
        
        const variation = (Math.random() - 0.5) * 0.05;
        const price = basePrice * (1 + variation * (days - i) / days);
        data.push(price.toFixed(2));
    }
    
    if (stockChart) {
        stockChart.destroy();
    }
    
    stockChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: `${stock.symbol} - ${stock.name}`,
                data: data,
                borderColor: stock.change >= 0 ? '#10b981' : '#ef4444',
                backgroundColor: stock.change >= 0 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return 'R$ ' + context.parsed.y.toFixed(2);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    ticks: {
                        callback: function(value) {
                            return 'R$ ' + value.toFixed(2);
                        }
                    }
                }
            }
        }
    });
}

function buyStock(symbol, price) {
    const stock = stocksData.find(s => s.symbol === symbol);
    const quantity = prompt(`Quantas ações de ${symbol} deseja comprar? (${formatCurrency(price)} cada)`);
    
    if (quantity && parseInt(quantity) > 0) {
        const total = price * parseInt(quantity);
        if (total <= appState.user.balance) {
            appState.user.balance -= total;
            updateBalance();
            addTransaction('Compra de Ação', `${quantity}x ${symbol}`, -total, 'trending-up');
            showModal('success', 'Compra Realizada', `Você comprou ${quantity} ações de ${symbol} por ${formatCurrency(total)}.`);
            saveToLocalStorage();
        } else {
            showModal('error', 'Saldo Insuficiente', 'Você não tem saldo suficiente para esta compra.');
        }
    }
}

// ========== Criptomoedas ==========
const cryptoData = [
    { symbol: 'BTC', name: 'Bitcoin', price: 285000, change: 3.5 },
    { symbol: 'ETH', name: 'Ethereum', price: 15800, change: 5.2 },
    { symbol: 'BNB', name: 'Binance Coin', price: 1850, change: -1.8 },
    { symbol: 'SOL', name: 'Solana', price: 650, change: 8.3 },
    { symbol: 'ADA', name: 'Cardano', price: 2.45, change: -2.1 },
    { symbol: 'DOT', name: 'Polkadot', price: 28.50, change: 4.7 }
];

let cryptoChart = null;
let selectedCrypto = null;

function renderCrypto() {
    const container = document.getElementById('cripto-list');
    container.innerHTML = cryptoData.map(crypto => {
        const changeClass = crypto.change >= 0 ? 'positive' : 'negative';
        const changeIcon = crypto.change >= 0 ? '▲' : '▼';
        return `
            <div class="stock-card" onclick="selectCrypto('${crypto.symbol}')">
                <div class="stock-header">
                    <div>
                        <h4>${crypto.symbol}</h4>
                        <p class="stock-name">${crypto.name}</p>
                    </div>
                    <div class="stock-price">
                        <div class="price">${formatCurrency(crypto.price)}</div>
                        <div class="change ${changeClass}">${changeIcon} ${Math.abs(crypto.change)}%</div>
                    </div>
                </div>
                <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); buyCrypto('${crypto.symbol}', ${crypto.price})">Comprar</button>
            </div>
        `;
    }).join('');
}

function selectCrypto(symbol) {
    selectedCrypto = cryptoData.find(c => c.symbol === symbol);
    if (selectedCrypto) {
        renderCryptoChart(selectedCrypto);
    }
}

function renderCryptoChart(crypto) {
    const ctx = document.getElementById('crypto-chart');
    if (!ctx) return;
    
    // Gerar dados históricos simulados
    const days = 30;
    const basePrice = crypto.price;
    const data = [];
    const labels = [];
    
    for (let i = days; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        labels.push(date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }));
        
        const variation = (Math.random() - 0.5) * 0.1;
        const price = basePrice * (1 + variation * (days - i) / days);
        data.push(price.toFixed(2));
    }
    
    if (cryptoChart) {
        cryptoChart.destroy();
    }
    
    cryptoChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: `${crypto.symbol} - ${crypto.name}`,
                data: data,
                borderColor: crypto.change >= 0 ? '#10b981' : '#ef4444',
                backgroundColor: crypto.change >= 0 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return 'R$ ' + context.parsed.y.toFixed(2);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    ticks: {
                        callback: function(value) {
                            return 'R$ ' + value.toFixed(2);
                        }
                    }
                }
            }
        }
    });
}

function buyCrypto(symbol, price) {
    const crypto = cryptoData.find(c => c.symbol === symbol);
    const amount = prompt(`Digite o valor em reais que deseja investir em ${symbol}:`);
    
    if (amount && parseFloat(amount) > 0) {
        const total = parseFloat(amount);
        if (total <= appState.user.balance) {
            const quantity = (total / price).toFixed(8);
            appState.user.balance -= total;
            updateBalance();
            addTransaction('Compra de Cripto', `${quantity} ${symbol}`, -total, 'bitcoin');
            showModal('success', 'Compra Realizada', `Você comprou ${quantity} ${symbol} por ${formatCurrency(total)}.`);
            saveToLocalStorage();
        } else {
            showModal('error', 'Saldo Insuficiente', 'Você não tem saldo suficiente para esta compra.');
        }
    }
}

// Inicializar investimentos ao carregar
document.addEventListener('DOMContentLoaded', () => {
    renderRendaFixa();
    renderRendaVariavel();
    renderStocks();
    renderCrypto();
    
    // Selecionar primeira ação por padrão
    if (stocksData.length > 0) {
        selectStock(stocksData[0].symbol);
    }
    
    // Selecionar primeira cripto por padrão
    if (cryptoData.length > 0) {
        selectCrypto(cryptoData[0].symbol);
    }
});

window.investInProduct = investInProduct;
window.selectStock = selectStock;
window.buyStock = buyStock;
window.selectCrypto = selectCrypto;
window.buyCrypto = buyCrypto;

// ========== FGTS ==========
if (!appState.fgts) {
    appState.fgts = {
        balance: 8500.00,
        withdrawals: []
    };
}

function updateFGTSBalance() {
    const balanceEl = document.getElementById('fgts-balance');
    if (balanceEl) {
        balanceEl.textContent = formatCurrency(appState.fgts.balance);
    }
}

function renderFGTSHistory() {
    const container = document.getElementById('fgts-history');
    if (!container) return;
    
    if (appState.fgts.withdrawals.length === 0) {
        container.innerHTML = '<p class="empty-state">Nenhum saque realizado</p>';
        return;
    }
    
    container.innerHTML = appState.fgts.withdrawals.map(withdrawal => `
        <div class="transaction-item">
            <div class="transaction-info">
                <div class="transaction-icon"><i data-lucide="piggy-bank"></i></div>
                <div class="transaction-details">
                    <div class="transaction-title">${withdrawal.modality}</div>
                    <div class="transaction-date">${withdrawal.date.toLocaleDateString('pt-BR')}</div>
                </div>
            </div>
            <div class="transaction-value positive">${formatCurrency(withdrawal.value)}</div>
        </div>
    `).join('');
    
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// Event listener para formulário de FGTS
document.addEventListener('DOMContentLoaded', () => {
    const fgtsForm = document.getElementById('fgts-form');
    if (fgtsForm) {
        fgtsForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const modality = document.getElementById('fgts-modality').value;
            const value = parseFloat(document.getElementById('fgts-value').value);
            const account = document.getElementById('fgts-account').value;
            
            const modalityNames = {
                'aniversario': 'Saque-Aniversário',
                'imovel': 'Compra de Imóvel',
                'demissao': 'Demissão sem Justa Causa',
                'aposentadoria': 'Aposentadoria'
            };
            
            if (value > appState.fgts.balance) {
                showModal('error', 'Saldo Insuficiente', 'Você não tem saldo suficiente no FGTS para este saque.');
                return;
            }
            
            appState.fgts.balance -= value;
            appState.user.balance += value;
            
            appState.fgts.withdrawals.push({
                modality: modalityNames[modality],
                value: value,
                account: account,
                date: new Date()
            });
            
            updateFGTSBalance();
            updateBalance();
            renderFGTSHistory();
            addTransaction('FGTS', modalityNames[modality], value, 'piggy-bank');
            
            showModal('success', 'Saque Realizado', `Saque de ${formatCurrency(value)} realizado com sucesso!`);
            fgtsForm.reset();
            saveToLocalStorage();
        });
    }
    
    updateFGTSBalance();
    renderFGTSHistory();
});

// ========== Loteria Virtual ==========
if (!appState.lottery) {
    appState.lottery = {
        bets: []
    };
}

const lotteryConfig = {
    megasena: { count: 6, max: 60, price: 5.00, name: 'Mega-Sena' },
    quina: { count: 5, max: 80, price: 2.50, name: 'Quina' },
    lotofacil: { count: 15, max: 25, price: 3.00, name: 'Lotofácil' }
};

function generateLotteryNumbers(type) {
    const config = lotteryConfig[type];
    const numbers = [];
    
    while (numbers.length < config.count) {
        const num = Math.floor(Math.random() * config.max) + 1;
        if (!numbers.includes(num)) {
            numbers.push(num);
        }
    }
    
    return numbers.sort((a, b) => a - b);
}

function renderLotteryNumbers(type, numbers) {
    const container = document.getElementById(`${type}-numbers`);
    if (!container) return;
    
    container.innerHTML = numbers.map(num => 
        `<div class="lottery-number">${num.toString().padStart(2, '0')}</div>`
    ).join('');
}

// Estado para rastreamento de números selecionados manualmente
const lotteryManualSelection = {
    megasena: [],
    quina: [],
    lotofacil: []
};

function createNumberGrid(type) {
    const config = lotteryConfig[type];
    const gridContainer = document.getElementById(`${type}-number-grid`);
    if (!gridContainer) return;
    
    gridContainer.innerHTML = '';
    
    for (let i = 1; i <= config.max; i++) {
        const numberBtn = document.createElement('button');
        numberBtn.type = 'button';
        numberBtn.className = 'number-btn';
        numberBtn.textContent = i.toString().padStart(2, '0');
        numberBtn.dataset.number = i;
        
        numberBtn.addEventListener('click', (e) => {
            e.preventDefault();
            toggleNumberSelection(type, i, numberBtn);
        });
        
        gridContainer.appendChild(numberBtn);
    }
}

function toggleNumberSelection(type, number, btn) {
    const config = lotteryConfig[type];
    const selected = lotteryManualSelection[type];
    const index = selected.indexOf(number);
    
    if (index > -1) {
        selected.splice(index, 1);
        btn.classList.remove('selected');
    } else {
        if (selected.length < config.count) {
            selected.push(number);
            btn.classList.add('selected');
        } else {
            showModal('warning', 'Limite Atingido', `Você já selecionou ${config.count} números.`);
        }
    }
    
    updateSelectedDisplay(type);
}

function updateSelectedDisplay(type) {
    const display = document.getElementById(`${type}-selected`);
    const selected = lotteryManualSelection[type];
    
    if (display) {
        if (selected.length === 0) {
            display.innerHTML = '<span class="empty">Nenhum número selecionado</span>';
        } else {
            display.innerHTML = selected
                .sort((a, b) => a - b)
                .map(n => `<span class="lottery-number-small">${n.toString().padStart(2, '0')}</span>`)
                .join('');
        }
    }
}

function initializeLottery() {
    // Inicializar botões de modo de seleção
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const type = btn.dataset.type;
            const mode = btn.dataset.mode;
            
            // Atualizar botões ativos
            document.querySelectorAll(`.mode-btn[data-type="${type}"]`).forEach(b => {
                b.classList.remove('active');
            });
            btn.classList.add('active');
            
            // Mostrar/esconder grids
            const randomDisplay = document.getElementById(`${type}-numbers`);
            const manualDisplay = document.getElementById(`${type}-manual-grid`);
            
            if (mode === 'random') {
                randomDisplay.style.display = 'flex';
                manualDisplay.style.display = 'none';
            } else {
                randomDisplay.style.display = 'none';
                manualDisplay.style.display = 'block';
                createNumberGrid(type);
                updateSelectedDisplay(type);
            }
        });
    });
    
    Object.keys(lotteryConfig).forEach(type => {
        const generateBtn = document.getElementById(`generate-${type}`);
        const betBtn = document.getElementById(`bet-${type}`);
        
        let currentNumbers = [];
        
        if (generateBtn) {
            generateBtn.addEventListener('click', () => {
                const mode = document.querySelector(`.mode-btn.active[data-type="${type}"]`).dataset.mode;
                
                if (mode === 'random') {
                    currentNumbers = generateLotteryNumbers(type);
                    renderLotteryNumbers(type, currentNumbers);
                } else {
                    currentNumbers = [...lotteryManualSelection[type]];
                    if (currentNumbers.length === 0) {
                        showModal('warning', 'Números não selecionados', 'Por favor, selecione os números manualmente.');
                        return;
                    }
                }
            });
        }
        
        if (betBtn) {
            betBtn.addEventListener('click', () => {
                const mode = document.querySelector(`.mode-btn.active[data-type="${type}"]`).dataset.mode;
                
                if (mode === 'random') {
                    if (currentNumbers.length === 0) {
                        showModal('error', 'Números não gerados', 'Por favor, gere os números antes de apostar.');
                        return;
                    }
                } else {
                    currentNumbers = [...lotteryManualSelection[type]];
                    if (currentNumbers.length === 0) {
                        showModal('error', 'Números não selecionados', 'Por favor, selecione os números antes de apostar.');
                        return;
                    }
                }
                
                const config = lotteryConfig[type];
                
                if (appState.user.balance < config.price) {
                    showModal('error', 'Saldo Insuficiente', `Você precisa de ${formatCurrency(config.price)} para fazer esta aposta.`);
                    return;
                }
                
                appState.user.balance -= config.price;
                updateBalance();
                
                appState.lottery.bets.push({
                    type: config.name,
                    numbers: [...currentNumbers],
                    value: config.price,
                    date: new Date()
                });
                
                addTransaction('Loteria', config.name, -config.price, 'ticket');
                renderLotteryHistory();
                
                showModal('success', 'Aposta Realizada', `Sua aposta na ${config.name} foi registrada! Boa sorte!`);
                currentNumbers = [];
                lotteryManualSelection[type] = [];
                renderLotteryNumbers(type, []);
                updateSelectedDisplay(type);
                saveToLocalStorage();
            });
        }
        
        // Gerar números iniciais
        currentNumbers = generateLotteryNumbers(type);
        renderLotteryNumbers(type, currentNumbers);
    });
}

function renderLotteryHistory() {
    const container = document.getElementById('lottery-history');
    if (!container) return;
    
    if (appState.lottery.bets.length === 0) {
        container.innerHTML = '<p class="empty-state">Nenhuma aposta realizada</p>';
        return;
    }
    
    container.innerHTML = appState.lottery.bets.slice().reverse().map(bet => `
        <div class="transaction-item">
            <div class="transaction-info">
                <div class="transaction-icon"><i data-lucide="ticket"></i></div>
                <div class="transaction-details">
                    <div class="transaction-title">${bet.type}</div>
                    <div class="transaction-date">${bet.date.toLocaleDateString('pt-BR')}</div>
                    <div class="lottery-bet-numbers">
                        ${bet.numbers.map(n => `<span class="lottery-number-small">${n.toString().padStart(2, '0')}</span>`).join(' ')}
                    </div>
                </div>
            </div>
            <div class="transaction-value negative">${formatCurrency(bet.value)}</div>
        </div>
    `).join('');
    
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initializeLottery();
    renderLotteryHistory();
});

// ========== Seguros ==========
if (!appState.insurance) {
    appState.insurance = {
        home: null,
        car: null
    };
}

// Seguro Residencial
document.addEventListener('DOMContentLoaded', () => {
    const simulateHomeBtn = document.getElementById('simulate-home-insurance');
    const contractHomeBtn = document.getElementById('contract-home-insurance');
    
    if (simulateHomeBtn) {
        simulateHomeBtn.addEventListener('click', () => {
            const homeType = document.getElementById('home-type').value;
            const homeValue = parseFloat(document.getElementById('home-value').value);
            const homeCep = document.getElementById('home-cep').value;
            
            if (!homeType || !homeValue || !homeCep) {
                showModal('error', 'Dados Incompletos', 'Por favor, preencha todos os campos.');
                return;
            }
            
            // Calcular seguro baseado no valor do imóvel e coberturas
            const coverages = document.querySelectorAll('input[name="home-coverage"]:checked');
            let baseRate = 0.003; // 0.3% do valor do imóvel
            
            // Ajustar taxa baseado no tipo
            if (homeType === 'casa') {
                baseRate *= 1.2; // Casas são mais caras
            }
            
            // Adicionar por cobertura extra
            baseRate += (coverages.length - 1) * 0.0005;
            
            const yearlyValue = homeValue * baseRate;
            const monthlyValue = yearlyValue / 12;
            
            document.getElementById('home-insurance-monthly').textContent = formatCurrency(monthlyValue);
            document.getElementById('home-insurance-yearly').textContent = formatCurrency(yearlyValue);
            document.getElementById('home-insurance-result').classList.remove('hidden');
        });
    }
    
    if (contractHomeBtn) {
        contractHomeBtn.addEventListener('click', () => {
            const monthlyValue = parseFloat(document.getElementById('home-insurance-monthly').textContent.replace('R$', '').replace('.', '').replace(',', '.'));
            
            if (appState.user.balance < monthlyValue) {
                showModal('error', 'Saldo Insuficiente', 'Você não tem saldo suficiente para contratar este seguro.');
                return;
            }
            
            const homeType = document.getElementById('home-type').value;
            const homeValue = parseFloat(document.getElementById('home-value').value);
            
            appState.user.balance -= monthlyValue;
            updateBalance();
            
            appState.insurance.home = {
                type: homeType,
                value: homeValue,
                monthlyPayment: monthlyValue,
                startDate: new Date()
            };
            
            addTransaction('Seguro Residencial', 'Primeira Parcela', -monthlyValue, 'shield');
            showModal('success', 'Seguro Contratado', `Seu seguro residencial foi contratado com sucesso! Valor mensal: ${formatCurrency(monthlyValue)}`);
            
            document.getElementById('seguro-residencial-form').reset();
            document.getElementById('home-insurance-result').classList.add('hidden');
            saveToLocalStorage();
        });
    }
});

// Seguro Auto
document.addEventListener('DOMContentLoaded', () => {
    const simulateCarBtn = document.getElementById('simulate-car-insurance');
    const contractCarBtn = document.getElementById('contract-car-insurance');
    
    if (simulateCarBtn) {
        simulateCarBtn.addEventListener('click', () => {
            const carBrand = document.getElementById('car-brand').value;
            const carModel = document.getElementById('car-model').value;
            const carYear = parseInt(document.getElementById('car-year').value);
            const carValue = parseFloat(document.getElementById('car-value').value);
            const carCep = document.getElementById('car-cep').value;
            const driverAge = parseInt(document.getElementById('driver-age').value);
            
            if (!carBrand || !carModel || !carYear || !carValue || !carCep || !driverAge) {
                showModal('error', 'Dados Incompletos', 'Por favor, preencha todos os campos.');
                return;
            }
            
            // Calcular seguro baseado em múltiplos fatores
            let baseRate = 0.05; // 5% do valor do veículo
            
            // Ajustar por idade do veículo
            const vehicleAge = new Date().getFullYear() - carYear;
            if (vehicleAge > 10) {
                baseRate *= 1.3;
            } else if (vehicleAge > 5) {
                baseRate *= 1.15;
            }
            
            // Ajustar por idade do condutor
            if (driverAge < 25) {
                baseRate *= 1.5;
            } else if (driverAge > 65) {
                baseRate *= 1.2;
            }
            
            // Coberturas
            const coverages = document.querySelectorAll('input[name="car-coverage"]:checked');
            baseRate += (coverages.length - 1) * 0.005;
            
            const yearlyValue = carValue * baseRate;
            const monthlyValue = yearlyValue / 12;
            
            document.getElementById('car-insurance-monthly').textContent = formatCurrency(monthlyValue);
            document.getElementById('car-insurance-yearly').textContent = formatCurrency(yearlyValue);
            document.getElementById('car-insurance-result').classList.remove('hidden');
        });
    }
    
    if (contractCarBtn) {
        contractCarBtn.addEventListener('click', () => {
            const monthlyValue = parseFloat(document.getElementById('car-insurance-monthly').textContent.replace('R$', '').replace('.', '').replace(',', '.'));
            
            if (appState.user.balance < monthlyValue) {
                showModal('error', 'Saldo Insuficiente', 'Você não tem saldo suficiente para contratar este seguro.');
                return;
            }
            
            const carBrand = document.getElementById('car-brand').value;
            const carModel = document.getElementById('car-model').value;
            const carYear = parseInt(document.getElementById('car-year').value);
            const carValue = parseFloat(document.getElementById('car-value').value);
            
            appState.user.balance -= monthlyValue;
            updateBalance();
            
            appState.insurance.car = {
                brand: carBrand,
                model: carModel,
                year: carYear,
                value: carValue,
                monthlyPayment: monthlyValue,
                startDate: new Date()
            };
            
            addTransaction('Seguro Auto', 'Primeira Parcela', -monthlyValue, 'shield');
            showModal('success', 'Seguro Contratado', `Seu seguro auto foi contratado com sucesso! Valor mensal: ${formatCurrency(monthlyValue)}`);
            
            document.getElementById('seguro-auto-form').reset();
            document.getElementById('car-insurance-result').classList.add('hidden');
            saveToLocalStorage();
        });
    }
});
