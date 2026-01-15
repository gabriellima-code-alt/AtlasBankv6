// ========== Sistema de Autenticação com Registro ==========

// Estrutura de dados para usuários
const authSystem = {
    // Inicializar banco de dados de usuários
    initializeDatabase() {
        if (!localStorage.getItem('atlasbank_users')) {
            localStorage.setItem('atlasbank_users', JSON.stringify({}));
        }
    },

    // Registrar novo usuário
    registerUser(userData) {
        this.initializeDatabase();
        
        const users = JSON.parse(localStorage.getItem('atlasbank_users'));
        
        // Validar se usuário já existe
        if (users[userData.username]) {
            return {
                success: false,
                message: 'Este usuário já está registrado'
            };
        }
        
        // Validar se email já existe
        const emailExists = Object.values(users).some(user => user.email === userData.email);
        if (emailExists) {
            return {
                success: false,
                message: 'Este e-mail já está registrado'
            };
        }
        
        // Criar novo usuário com dados iniciais
        const newUser = {
            username: userData.username,
            name: userData.name,
            email: userData.email,
            password: this.hashPassword(userData.password), // Simular hash
            balance: 5000.00, // Saldo inicial
            accountNumber: this.generateAccountNumber(),
            cpf: this.generateCPF(),
            phone: '(11) 98765-4321',
            createdAt: new Date().toISOString(),
            lastLogin: null,
            transactions: [],
            investmentBoxes: [],
            lottery: { bets: [] },
            insurance: { home: null, car: null },
            creditCard: {
                number: '**** **** **** ' + Math.floor(Math.random() * 9000 + 1000),
                limit: 5000.00,
                currentInvoice: 0.00,
                invoiceTransactions: [],
                dueDate: new Date(new Date().setDate(new Date().getDate() + 10))
            }
        };
        
        // Salvar usuário
        users[userData.username] = newUser;
        localStorage.setItem('atlasbank_users', JSON.stringify(users));
        
        return {
            success: true,
            message: 'Conta criada com sucesso!',
            user: newUser
        };
    },

    // Fazer login
    login(username, password) {
        this.initializeDatabase();
        
        const users = JSON.parse(localStorage.getItem('atlasbank_users'));
        const user = users[username];
        
        if (!user) {
            return {
                success: false,
                message: 'Usuário não encontrado'
            };
        }
        
        // Validar senha (comparação simples para demo)
        if (!this.verifyPassword(password, user.password)) {
            return {
                success: false,
                message: 'Senha incorreta'
            };
        }
        
        // Atualizar último login
        user.lastLogin = new Date().toISOString();
        users[username] = user;
        localStorage.setItem('atlasbank_users', JSON.stringify(users));
        
        // Salvar sessão do usuário logado
        const sessionData = {
            username: user.username,
            name: user.name,
            email: user.email,
            balance: user.balance,
            accountNumber: user.accountNumber,
            cpf: user.cpf,
            phone: user.phone,
            loginTime: new Date().toISOString()
        };
        
        localStorage.setItem('bankAppUser', JSON.stringify(sessionData));
        
        return {
            success: true,
            message: 'Login realizado com sucesso!',
            user: sessionData
        };
    },

    // Logout
    logout() {
        localStorage.removeItem('bankAppUser');
        localStorage.removeItem('rememberMe');
        localStorage.removeItem('savedUsername');
        localStorage.removeItem('bankAppState');
    },

    // Verificar se usuário está logado
    isLoggedIn() {
        return localStorage.getItem('bankAppUser') !== null;
    },

    // Obter usuário logado
    getLoggedInUser() {
        const userData = localStorage.getItem('bankAppUser');
        return userData ? JSON.parse(userData) : null;
    },

    // Validar força da senha
    validatePassword(password) {
        const errors = [];
        
        if (password.length < 6) {
            errors.push('Senha deve ter pelo menos 6 caracteres');
        }
        if (!/[A-Z]/.test(password)) {
            errors.push('Senha deve conter pelo menos uma letra maiúscula');
        }
        if (!/[a-z]/.test(password)) {
            errors.push('Senha deve conter pelo menos uma letra minúscula');
        }
        if (!/[0-9]/.test(password)) {
            errors.push('Senha deve conter pelo menos um número');
        }
        
        return {
            isValid: errors.length === 0,
            errors: errors
        };
    },

    // Simular hash de senha (em produção usar bcrypt)
    hashPassword(password) {
        return btoa(password + 'atlasbank_salt_2026');
    },

    // Verificar senha
    verifyPassword(password, hash) {
        return this.hashPassword(password) === hash;
    },

    // Gerar número de conta
    generateAccountNumber() {
        const num = Math.floor(Math.random() * 900000) + 100000;
        return num.toString().slice(0, 5) + '-' + num.toString().slice(5);
    },

    // Gerar CPF simulado
    generateCPF() {
        const part1 = Math.floor(Math.random() * 999).toString().padStart(3, '0');
        const part2 = Math.floor(Math.random() * 999).toString().padStart(3, '0');
        const part3 = Math.floor(Math.random() * 9999).toString().padStart(4, '0');
        return `${part1}.${part2}.${part3}-${Math.floor(Math.random() * 99).toString().padStart(2, '0')}`;
    },

    // Obter dados do usuário do banco de dados
    getUserData(username) {
        this.initializeDatabase();
        const users = JSON.parse(localStorage.getItem('atlasbank_users'));
        return users[username] || null;
    },

    // Salvar dados do usuário
    saveUserData(username, userData) {
        this.initializeDatabase();
        const users = JSON.parse(localStorage.getItem('atlasbank_users'));
        
        if (users[username]) {
            users[username] = { ...users[username], ...userData };
            localStorage.setItem('atlasbank_users', JSON.stringify(users));
            return true;
        }
        
        return false;
    }
};

// Inicializar sistema
document.addEventListener('DOMContentLoaded', () => {
    authSystem.initializeDatabase();
});


// ========== Recuperação de Senha ==========

// Perguntas de segurança padrão
const securityQuestions = [
    'Qual é o nome do seu primeiro animal de estimação?',
    'Em que cidade você nasceu?',
    'Qual é o nome da sua mãe?',
    'Qual é sua comida favorita?',
    'Qual é o nome do seu melhor amigo de infância?'
];

authSystem.initiatePasswordRecovery = function(identifier) {
    this.initializeDatabase();
    
    const users = JSON.parse(localStorage.getItem('atlasbank_users'));
    let user = null;
    let username = null;
    
    // Procurar por username ou email
    for (const [uname, userData] of Object.entries(users)) {
        if (uname === identifier || userData.email === identifier) {
            user = userData;
            username = uname;
            break;
        }
    }
    
    if (!user) {
        return {
            success: false,
            message: 'Usuário ou e-mail não encontrado'
        };
    }
    
    // Gerar pergunta de segurança
    const questionIndex = Math.floor(Math.random() * securityQuestions.length);
    const question = securityQuestions[questionIndex];
    
    // Salvar dados temporários de recuperação
    const recoveryData = {
        username: username,
        question: question,
        questionIndex: questionIndex,
        timestamp: Date.now()
    };
    
    sessionStorage.setItem('passwordRecovery', JSON.stringify(recoveryData));
    
    return {
        success: true,
        message: 'Usuário encontrado',
        question: question
    };
};

authSystem.verifySecurityAnswer = function(answer) {
    const recoveryData = JSON.parse(sessionStorage.getItem('passwordRecovery'));
    
    if (!recoveryData) {
        return {
            success: false,
            message: 'Sessão de recuperação expirada'
        };
    }
    
    // Para demonstração, aceitar qualquer resposta não vazia
    // Em produção, seria comparado com resposta armazenada com hash
    if (!answer || answer.trim().length === 0) {
        return {
            success: false,
            message: 'Por favor, digite uma resposta'
        };
    }
    
    return {
        success: true,
        message: 'Identidade verificada'
    };
};

authSystem.resetPassword = function(newPassword) {
    const recoveryData = JSON.parse(sessionStorage.getItem('passwordRecovery'));
    
    if (!recoveryData) {
        return {
            success: false,
            message: 'Sessão de recuperação expirada'
        };
    }
    
    this.initializeDatabase();
    const users = JSON.parse(localStorage.getItem('atlasbank_users'));
    const username = recoveryData.username;
    
    if (!users[username]) {
        return {
            success: false,
            message: 'Usuário não encontrado'
        };
    }
    
    // Atualizar senha
    users[username].password = this.hashPassword(newPassword);
    localStorage.setItem('atlasbank_users', JSON.stringify(users));
    
    // Limpar dados de recuperação
    sessionStorage.removeItem('passwordRecovery');
    
    return {
        success: true,
        message: 'Senha redefinida com sucesso'
    };
};

authSystem.getRecoveryQuestion = function() {
    const recoveryData = JSON.parse(sessionStorage.getItem('passwordRecovery'));
    return recoveryData ? recoveryData.question : null;
};
