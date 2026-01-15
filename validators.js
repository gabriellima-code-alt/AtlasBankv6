// ========== Input Validators and Formatters ==========
// Sistema de validação e formatação de campos de entrada

// ========== CPF ==========
function formatCPF(value) {
    // Remove tudo que não é número
    value = value.replace(/\D/g, '');
    
    // Limita a 11 dígitos
    value = value.substring(0, 11);
    
    // Formata como XXX.XXX.XXX-XX
    if (value.length > 0) {
        value = value.replace(/(\d{3})(\d)/, '$1.$2');
    }
    if (value.length > 7) {
        value = value.replace(/(\d{3})\.(\d{3})(\d)/, '$1.$2.$3');
    }
    if (value.length > 11) {
        value = value.replace(/(\d{3})\.(\d{3})\.(\d{3})(\d)/, '$1.$2.$3-$4');
    }
    
    return value;
}

function validateCPF(cpf) {
    // Remove formatação
    cpf = cpf.replace(/\D/g, '');
    
    // Verifica se tem 11 dígitos
    if (cpf.length !== 11) {
        return false;
    }
    
    // Verifica se todos os dígitos são iguais (CPF inválido)
    if (/^(\d)\1{10}$/.test(cpf)) {
        return false;
    }
    
    // Calcula primeiro dígito verificador
    let sum = 0;
    let remainder;
    
    for (let i = 1; i <= 9; i++) {
        sum += parseInt(cpf.substring(i - 1, i)) * (11 - i);
    }
    
    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) {
        remainder = 0;
    }
    
    if (remainder !== parseInt(cpf.substring(9, 10))) {
        return false;
    }
    
    // Calcula segundo dígito verificador
    sum = 0;
    for (let i = 1; i <= 10; i++) {
        sum += parseInt(cpf.substring(i - 1, i)) * (12 - i);
    }
    
    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) {
        remainder = 0;
    }
    
    if (remainder !== parseInt(cpf.substring(10, 11))) {
        return false;
    }
    
    return true;
}

// ========== Email ==========
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function formatEmail(value) {
    // Remove espaços
    value = value.trim().toLowerCase();
    return value;
}

// ========== Telefone ==========
function formatPhone(value) {
    // Remove tudo que não é número
    value = value.replace(/\D/g, '');
    
    // Limita a 11 dígitos
    value = value.substring(0, 11);
    
    // Formata como (XX) XXXXX-XXXX ou (XX) XXXX-XXXX
    if (value.length > 0) {
        value = value.replace(/(\d{2})(\d)/, '($1) $2');
    }
    if (value.length > 8) {
        value = value.replace(/(\(\d{2}\) \d{4,5})(\d)/, '$1-$2');
    }
    
    return value;
}

function validatePhone(phone) {
    // Remove formatação
    phone = phone.replace(/\D/g, '');
    
    // Verifica se tem 10 ou 11 dígitos
    if (phone.length !== 10 && phone.length !== 11) {
        return false;
    }
    
    // Verifica se começa com 1-9 (primeiro dígito da área)
    if (!/^[1-9]/.test(phone)) {
        return false;
    }
    
    return true;
}

// ========== Boleto ==========
function formatBoleto(value) {
    // Remove tudo que não é número
    value = value.replace(/\D/g, '');
    
    // Limita a 47 dígitos (boleto tem 47 dígitos)
    value = value.substring(0, 47);
    
    // Formata como XXXXX.XXXXX XXXXX.XXXXXX XXXXX.XXXXXX X XXXXXXXXXXXXXXX
    if (value.length > 0) {
        value = value.replace(/(\d{5})(\d)/, '$1.$2');
    }
    if (value.length > 11) {
        value = value.replace(/(\d{5})\.(\d{5})(\d)/, '$1.$2 $3');
    }
    if (value.length > 18) {
        value = value.replace(/(\d{5})\.(\d{5}) (\d{5})\.(\d{6})(\d)/, '$1.$2 $3.$4 $5');
    }
    if (value.length > 29) {
        value = value.replace(/(\d{5})\.(\d{5}) (\d{5})\.(\d{6}) (\d{5})\.(\d{6})(\d)/, '$1.$2 $3.$4 $5.$6 $7');
    }
    if (value.length > 32) {
        value = value.replace(/(\d{5})\.(\d{5}) (\d{5})\.(\d{6}) (\d{5})\.(\d{6}) (\d)(\d)/, '$1.$2 $3.$4 $5.$6 $7 $8');
    }
    
    return value;
}

function validateBoleto(boleto) {
    // Remove formatação
    boleto = boleto.replace(/\D/g, '');
    
    // Verifica se tem 47 dígitos
    if (boleto.length !== 47) {
        return false;
    }
    
    // Verifica se todos os caracteres são números
    if (!/^\d+$/.test(boleto)) {
        return false;
    }
    
    return true;
}

// ========== Conta Bancária ==========
function formatBankAccount(value) {
    // Remove tudo que não é número ou hífen
    value = value.replace(/[^\d-]/g, '');
    
    // Limita a 12 caracteres (XXXXXXXX-XX)
    value = value.substring(0, 12);
    
    // Formata como XXXXXXXX-XX
    if (value.length > 8) {
        value = value.replace(/(\d{8})(\d)/, '$1-$2');
    }
    
    return value;
}

function validateBankAccount(account) {
    // Remove formatação
    account = account.replace(/\D/g, '');
    
    // Verifica se tem entre 8 e 10 dígitos
    if (account.length < 8 || account.length > 10) {
        return false;
    }
    
    return true;
}

// ========== Agência Bancária ==========
function formatBankAgency(value) {
    // Remove tudo que não é número
    value = value.replace(/\D/g, '');
    
    // Limita a 5 dígitos
    value = value.substring(0, 5);
    
    return value;
}

function validateBankAgency(agency) {
    // Remove formatação
    agency = agency.replace(/\D/g, '');
    
    // Verifica se tem entre 4 e 5 dígitos
    if (agency.length < 4 || agency.length > 5) {
        return false;
    }
    
    return true;
}

// ========== Banco ==========
function formatBankCode(value) {
    // Remove tudo que não é número
    value = value.replace(/\D/g, '');
    
    // Limita a 3 dígitos
    value = value.substring(0, 3);
    
    return value;
}

function validateBankCode(code) {
    // Remove formatação
    code = code.replace(/\D/g, '');
    
    // Verifica se tem 3 dígitos
    if (code.length !== 3) {
        return false;
    }
    
    return true;
}

// ========== Valor Monetário ==========
function formatCurrency(value) {
    // Remove tudo que não é número
    value = value.replace(/\D/g, '');
    
    // Converte para número e divide por 100 (centavos)
    let number = parseInt(value) / 100;
    
    // Formata como moeda brasileira
    return number.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

function validateCurrency(value) {
    // Remove formatação
    value = value.replace(/\D/g, '');
    
    // Verifica se é um número válido
    if (isNaN(parseInt(value))) {
        return false;
    }
    
    // Verifica se é maior que 0
    if (parseInt(value) <= 0) {
        return false;
    }
    
    return true;
}

function getCurrencyValue(value) {
    // Remove tudo que não é número
    value = value.replace(/\D/g, '');
    
    // Converte para número e divide por 100 (centavos)
    return parseInt(value) / 100;
}

// ========== Número Inteiro ==========
function formatInteger(value) {
    // Remove tudo que não é número
    value = value.replace(/\D/g, '');
    
    return value;
}

function validateInteger(value) {
    // Remove formatação
    value = value.replace(/\D/g, '');
    
    // Verifica se é um número válido
    if (isNaN(parseInt(value))) {
        return false;
    }
    
    return true;
}

// ========== Número Decimal ==========
function formatDecimal(value, maxDecimals = 2) {
    // Remove tudo que não é número ou ponto
    value = value.replace(/[^\d.]/g, '');
    
    // Remove múltiplos pontos
    let parts = value.split('.');
    if (parts.length > 2) {
        value = parts[0] + '.' + parts.slice(1).join('');
    }
    
    // Limita casas decimais
    if (parts.length === 2) {
        parts[1] = parts[1].substring(0, maxDecimals);
        value = parts[0] + '.' + parts[1];
    }
    
    return value;
}

function validateDecimal(value) {
    // Remove formatação
    value = value.replace(/[^\d.]/g, '');
    
    // Verifica se é um número válido
    if (isNaN(parseFloat(value))) {
        return false;
    }
    
    return true;
}

// ========== Chave PIX ==========
function validatePixKey(key, type) {
    switch (type) {
        case 'cpf':
            return validateCPF(key);
        case 'email':
            return validateEmail(key);
        case 'phone':
            return validatePhone(key);
        case 'random':
            // Chave aleatória tem 36 caracteres
            return key.length === 36;
        default:
            return false;
    }
}

// ========== Inicializar Validadores nos Campos ==========
function initializeValidators() {
    // CPF
    const cpfInputs = document.querySelectorAll('input[data-format="cpf"]');
    cpfInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            e.target.value = formatCPF(e.target.value);
        });
        input.addEventListener('blur', (e) => {
            if (e.target.value && !validateCPF(e.target.value)) {
                e.target.classList.add('input-error');
                showFieldError(e.target, 'CPF inválido');
            } else {
                e.target.classList.remove('input-error');
                clearFieldError(e.target);
            }
        });
    });
    
    // Email
    const emailInputs = document.querySelectorAll('input[data-format="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            e.target.value = formatEmail(e.target.value);
        });
        input.addEventListener('blur', (e) => {
            if (e.target.value && !validateEmail(e.target.value)) {
                e.target.classList.add('input-error');
                showFieldError(e.target, 'Email inválido');
            } else {
                e.target.classList.remove('input-error');
                clearFieldError(e.target);
            }
        });
    });
    
    // Telefone
    const phoneInputs = document.querySelectorAll('input[data-format="phone"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            e.target.value = formatPhone(e.target.value);
        });
        input.addEventListener('blur', (e) => {
            if (e.target.value && !validatePhone(e.target.value)) {
                e.target.classList.add('input-error');
                showFieldError(e.target, 'Telefone inválido (10 ou 11 dígitos)');
            } else {
                e.target.classList.remove('input-error');
                clearFieldError(e.target);
            }
        });
    });
    
    // Boleto
    const boletoInputs = document.querySelectorAll('input[data-format="boleto"]');
    boletoInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            e.target.value = formatBoleto(e.target.value);
        });
        input.addEventListener('blur', (e) => {
            if (e.target.value && !validateBoleto(e.target.value)) {
                e.target.classList.add('input-error');
                showFieldError(e.target, 'Boleto inválido (47 dígitos)');
            } else {
                e.target.classList.remove('input-error');
                clearFieldError(e.target);
            }
        });
    });
    
    // Conta Bancária
    const accountInputs = document.querySelectorAll('input[data-format="bank-account"]');
    accountInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            e.target.value = formatBankAccount(e.target.value);
        });
        input.addEventListener('blur', (e) => {
            if (e.target.value && !validateBankAccount(e.target.value)) {
                e.target.classList.add('input-error');
                showFieldError(e.target, 'Conta bancária inválida');
            } else {
                e.target.classList.remove('input-error');
                clearFieldError(e.target);
            }
        });
    });
    
    // Agência Bancária
    const agencyInputs = document.querySelectorAll('input[data-format="bank-agency"]');
    agencyInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            e.target.value = formatBankAgency(e.target.value);
        });
        input.addEventListener('blur', (e) => {
            if (e.target.value && !validateBankAgency(e.target.value)) {
                e.target.classList.add('input-error');
                showFieldError(e.target, 'Agência inválida (4-5 dígitos)');
            } else {
                e.target.classList.remove('input-error');
                clearFieldError(e.target);
            }
        });
    });
    
    // Banco
    const bankInputs = document.querySelectorAll('input[data-format="bank-code"]');
    bankInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            e.target.value = formatBankCode(e.target.value);
        });
        input.addEventListener('blur', (e) => {
            if (e.target.value && !validateBankCode(e.target.value)) {
                e.target.classList.add('input-error');
                showFieldError(e.target, 'Código de banco inválido (3 dígitos)');
            } else {
                e.target.classList.remove('input-error');
                clearFieldError(e.target);
            }
        });
    });
    
    // Moeda
    const currencyInputs = document.querySelectorAll('input[data-format="currency"]');
    currencyInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            e.target.value = formatCurrency(e.target.value);
        });
        input.addEventListener('blur', (e) => {
            if (e.target.value && !validateCurrency(e.target.value)) {
                e.target.classList.add('input-error');
                showFieldError(e.target, 'Valor inválido');
            } else {
                e.target.classList.remove('input-error');
                clearFieldError(e.target);
            }
        });
    });
    
    // Número Inteiro
    const integerInputs = document.querySelectorAll('input[data-format="integer"]');
    integerInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            e.target.value = formatInteger(e.target.value);
        });
        input.addEventListener('blur', (e) => {
            if (e.target.value && !validateInteger(e.target.value)) {
                e.target.classList.add('input-error');
                showFieldError(e.target, 'Número inválido');
            } else {
                e.target.classList.remove('input-error');
                clearFieldError(e.target);
            }
        });
    });
    
    // Número Decimal
    const decimalInputs = document.querySelectorAll('input[data-format="decimal"]');
    decimalInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            const maxDecimals = input.dataset.decimals || 2;
            e.target.value = formatDecimal(e.target.value, maxDecimals);
        });
        input.addEventListener('blur', (e) => {
            if (e.target.value && !validateDecimal(e.target.value)) {
                e.target.classList.add('input-error');
                showFieldError(e.target, 'Número decimal inválido');
            } else {
                e.target.classList.remove('input-error');
                clearFieldError(e.target);
            }
        });
    });
}

// ========== Funções Auxiliares ==========
function showFieldError(input, message) {
    let errorElement = input.nextElementSibling;
    
    if (!errorElement || !errorElement.classList.contains('field-error')) {
        errorElement = document.createElement('small');
        errorElement.className = 'field-error';
        input.parentNode.insertBefore(errorElement, input.nextSibling);
    }
    
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

function clearFieldError(input) {
    let errorElement = input.nextElementSibling;
    
    if (errorElement && errorElement.classList.contains('field-error')) {
        errorElement.style.display = 'none';
    }
}

// Inicializar validadores quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    initializeValidators();
});
