// Inicializar ícones Lucide
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initializeLoginPage();
});

function initializeLoginPage() {
    setupPasswordToggle();
    setupLoginForm();
    setupRegisterButton();
    setupForgotPassword();
}

// ========== Toggle Password Visibility ==========
function setupPasswordToggle() {
    const toggleBtn = document.getElementById('toggle-password');
    const passwordInput = document.getElementById('password');
    const eyeIcon = document.getElementById('eye-icon');

    if (toggleBtn && passwordInput && eyeIcon) {
        toggleBtn.addEventListener('click', () => {
            const isPassword = passwordInput.type === 'password';
            passwordInput.type = isPassword ? 'text' : 'password';
            
            // Trocar ícone
            eyeIcon.setAttribute('data-lucide', isPassword ? 'eye-off' : 'eye');
            lucide.createIcons();
        });
    }
}

// ========== Login Form Submission ==========
function setupLoginForm() {
    const loginForm = document.getElementById('login-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value;
            const rememberMe = document.getElementById('remember-me').checked;

            // Validação básica
            if (!username || !password) {
                showNotification('Por favor, preencha todos os campos', 'error');
                return;
            }

            // Usar sistema de autenticação
            performLogin(username, password, rememberMe);
        });
    }
}

function performLogin(username, password, rememberMe) {
    const loginBtn = document.querySelector('.btn-login');
    
    // Adicionar estado de loading
    loginBtn.classList.add('loading');
    loginBtn.disabled = true;

    // Simular chamada de API
    setTimeout(() => {
        // Usar sistema de autenticação
        const result = authSystem.login(username, password);
        
        if (result.success) {
            if (rememberMe) {
                localStorage.setItem('rememberMe', 'true');
                localStorage.setItem('savedUsername', username);
            } else {
                localStorage.removeItem('rememberMe');
                localStorage.removeItem('savedUsername');
            }

            // Redirecionar para a página principal
            showNotification(result.message, 'success');
            
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        } else {
            showNotification(result.message, 'error');
            loginBtn.classList.remove('loading');
            loginBtn.disabled = false;
        }
    }, 1500);
}

// ========== Register Button ==========
function setupRegisterButton() {
    const registerBtn = document.querySelector('.btn-register');
    const registerModal = document.getElementById('register-modal');
    const closeRegisterBtn = document.getElementById('close-register-modal');
    const backToLoginBtn = document.getElementById('back-to-login');
    const registerForm = document.getElementById('register-form');
    
    if (registerBtn) {
        registerBtn.addEventListener('click', (e) => {
            e.preventDefault();
            registerModal.style.display = 'flex';
        });
    }
    
    if (closeRegisterBtn) {
        closeRegisterBtn.addEventListener('click', () => {
            registerModal.style.display = 'none';
        });
    }
    
    if (backToLoginBtn) {
        backToLoginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            registerModal.style.display = 'none';
        });
    }
    
    // Fechar modal ao clicar fora
    if (registerModal) {
        registerModal.addEventListener('click', (e) => {
            if (e.target === registerModal) {
                registerModal.style.display = 'none';
            }
        });
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            performRegister();
        });
    }
    
    // Toggle password visibility no registro
    const toggleRegisterPassword = document.getElementById('toggle-register-password');
    if (toggleRegisterPassword) {
        toggleRegisterPassword.addEventListener('click', () => {
            const passwordInput = document.getElementById('register-password');
            const eyeIcon = document.getElementById('register-eye-icon');
            const isPassword = passwordInput.type === 'password';
            passwordInput.type = isPassword ? 'text' : 'password';
            eyeIcon.setAttribute('data-lucide', isPassword ? 'eye-off' : 'eye');
            lucide.createIcons();
        });
    }
}

function performRegister() {
    const name = document.getElementById('register-name').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const username = document.getElementById('register-username').value.trim();
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm-password').value;
    const agreeTerms = document.getElementById('register-terms').checked;
    
    // Validações
    if (!name || !email || !username || !password || !confirmPassword) {
        showNotification('Por favor, preencha todos os campos', 'error');
        return;
    }
    
    if (!agreeTerms) {
        showNotification('Você deve concordar com os Termos de Serviço', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('As senhas não coincidem', 'error');
        return;
    }
    
    if (username.length < 3) {
        showNotification('O usuário deve ter pelo menos 3 caracteres', 'error');
        return;
    }
    
    // Validar força da senha
    const passwordValidation = authSystem.validatePassword(password);
    if (!passwordValidation.isValid) {
        showNotification('Senha fraca: ' + passwordValidation.errors[0], 'error');
        return;
    }
    
    // Tentar registrar
    const registerBtn = document.querySelector('#register-form .btn-login');
    registerBtn.classList.add('loading');
    registerBtn.disabled = true;
    
    setTimeout(() => {
        const result = authSystem.registerUser({
            name,
            email,
            username,
            password
        });
        
        if (result.success) {
            showNotification(result.message, 'success');
            
            setTimeout(() => {
                // Fazer login automático
                const loginResult = authSystem.login(username, password);
                if (loginResult.success) {
                    window.location.href = 'index.html';
                }
            }, 1500);
        } else {
            showNotification(result.message, 'error');
            registerBtn.classList.remove('loading');
            registerBtn.disabled = false;
        }
    }, 1500);
}

// ========== Forgot Password ==========
function setupForgotPassword() {
    const forgotLink = document.querySelector('.forgot-password');
    
    if (forgotLink) {
        forgotLink.addEventListener('click', (e) => {
            e.preventDefault();
            showNotification('Funcionalidade de recuperação de senha em desenvolvimento', 'info');
        });
    }
}

// ========== Notification System ==========
function showNotification(message, type = 'info') {
    // Remover notificação existente
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Criar nova notificação
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i data-lucide="${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;

    // Adicionar estilos inline
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        max-width: 90%;
        font-size: 0.95rem;
    `;

    document.body.appendChild(notification);
    lucide.createIcons();

    // Remover após 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'x-circle',
        info: 'info',
        warning: 'alert-triangle'
    };
    return icons[type] || 'info';
}

function getNotificationColor(type) {
    const colors = {
        success: '#00ab63',
        error: '#ea1d2c',
        info: '#820ad1',
        warning: '#ff9500'
    };
    return colors[type] || '#820ad1';
}

// ========== Auto-fill Remember Me ==========
window.addEventListener('load', () => {
    const rememberMe = localStorage.getItem('rememberMe');
    const savedUsername = localStorage.getItem('savedUsername');
    
    if (rememberMe === 'true' && savedUsername) {
        document.getElementById('username').value = savedUsername;
        document.getElementById('remember-me').checked = true;
    }
});

// Adicionar estilos de animação ao documento
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }

    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }

    .notification-content i {
        width: 20px;
        height: 20px;
        flex-shrink: 0;
    }

    .login-modal {
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.6);
        z-index: 2000;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(4px);
    }

    .login-modal.active {
        display: flex;
    }

    .register-card {
        position: relative;
        max-height: 90vh;
        overflow-y: auto;
    }

    .modal-close-btn {
        position: absolute;
        top: 1.5rem;
        right: 1.5rem;
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: var(--text-secondary);
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 8px;
        transition: all 0.2s ease;
    }

    .modal-close-btn:hover {
        background-color: var(--bg-tertiary);
        color: var(--text-primary);
    }

    .btn-login.loading {
        opacity: 0.7;
        pointer-events: none;
    }
`;
document.head.appendChild(style);


// ========== Recuperação de Senha ==========
function setupForgotPasswordModal() {
    const forgotLink = document.getElementById('forgot-password-link');
    const forgotModal = document.getElementById('forgot-password-modal');
    const closeForgotBtn = document.getElementById('close-forgot-modal');
    const backToLoginForgot = document.getElementById('back-to-login-forgot');
    const backToStep1 = document.getElementById('back-to-step-1');
    const backToLoginSuccess = document.getElementById('back-to-login-success');
    
    // Abrir modal
    if (forgotLink) {
        forgotLink.addEventListener('click', (e) => {
            e.preventDefault();
            forgotModal.style.display = 'flex';
        });
    }
    
    // Fechar modal
    if (closeForgotBtn) {
        closeForgotBtn.addEventListener('click', () => {
            forgotModal.style.display = 'none';
            resetForgotForm();
        });
    }
    
    if (backToLoginForgot) {
        backToLoginForgot.addEventListener('click', (e) => {
            e.preventDefault();
            forgotModal.style.display = 'none';
            resetForgotForm();
        });
    }
    
    if (backToStep1) {
        backToStep1.addEventListener('click', (e) => {
            e.preventDefault();
            showForgotStep(1);
        });
    }
    
    if (backToLoginSuccess) {
        backToLoginSuccess.addEventListener('click', (e) => {
            e.preventDefault();
            forgotModal.style.display = 'none';
            resetForgotForm();
        });
    }
    
    // Fechar ao clicar fora
    if (forgotModal) {
        forgotModal.addEventListener('click', (e) => {
            if (e.target === forgotModal) {
                forgotModal.style.display = 'none';
                resetForgotForm();
            }
        });
    }
    
    // Formulário de email
    const forgotEmailForm = document.getElementById('forgot-email-form');
    if (forgotEmailForm) {
        forgotEmailForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleForgotEmailSubmit();
        });
    }
    
    // Formulário de verificação
    const forgotVerifyForm = document.getElementById('forgot-verify-form');
    if (forgotVerifyForm) {
        forgotVerifyForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleForgotVerifySubmit();
        });
    }
    
    // Formulário de reset
    const forgotResetForm = document.getElementById('forgot-reset-form');
    if (forgotResetForm) {
        forgotResetForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleForgotResetSubmit();
        });
    }
    
    // Toggle password visibility
    const toggleNewPassword = document.getElementById('toggle-new-password');
    if (toggleNewPassword) {
        toggleNewPassword.addEventListener('click', () => {
            const passwordInput = document.getElementById('new-password');
            const eyeIcon = document.getElementById('new-password-eye-icon');
            const isPassword = passwordInput.type === 'password';
            passwordInput.type = isPassword ? 'text' : 'password';
            eyeIcon.setAttribute('data-lucide', isPassword ? 'eye-off' : 'eye');
            lucide.createIcons();
        });
    }
    
    // Monitorar força da senha
    const newPasswordInput = document.getElementById('new-password');
    if (newPasswordInput) {
        newPasswordInput.addEventListener('input', updatePasswordStrength);
    }
}

function handleForgotEmailSubmit() {
    const identifier = document.getElementById('forgot-identifier').value.trim();
    
    if (!identifier) {
        showNotification('Por favor, digite seu e-mail ou usuário', 'error');
        return;
    }
    
    const result = authSystem.initiatePasswordRecovery(identifier);
    
    if (result.success) {
        document.getElementById('security-question').textContent = result.question;
        showForgotStep(2);
    } else {
        showNotification(result.message, 'error');
    }
}

function handleForgotVerifySubmit() {
    const answer = document.getElementById('security-answer').value.trim();
    
    if (!answer) {
        showNotification('Por favor, responda a pergunta de segurança', 'error');
        return;
    }
    
    const result = authSystem.verifySecurityAnswer(answer);
    
    if (result.success) {
        showForgotStep(3);
    } else {
        showNotification(result.message, 'error');
    }
}

function handleForgotResetSubmit() {
    const newPassword = document.getElementById('new-password').value;
    const confirmPassword = document.getElementById('confirm-new-password').value;
    
    if (!newPassword || !confirmPassword) {
        showNotification('Por favor, preencha todos os campos', 'error');
        return;
    }
    
    if (newPassword !== confirmPassword) {
        showNotification('As senhas não coincidem', 'error');
        return;
    }
    
    if (newPassword.length < 6) {
        showNotification('A senha deve ter pelo menos 6 caracteres', 'error');
        return;
    }
    
    const passwordValidation = authSystem.validatePassword(newPassword);
    if (!passwordValidation.isValid) {
        showNotification('Senha fraca: ' + passwordValidation.errors[0], 'error');
        return;
    }
    
    const result = authSystem.resetPassword(newPassword);
    
    if (result.success) {
        showNotification('Senha redefinida com sucesso!', 'success');
        showForgotStep(4);
    } else {
        showNotification(result.message, 'error');
    }
}

function showForgotStep(stepNumber) {
    // Ocultar todos os passos
    document.querySelectorAll('.forgot-step').forEach(step => {
        step.style.display = 'none';
    });
    
    // Mostrar passo desejado
    const step = document.getElementById(`forgot-step-${stepNumber}`);
    if (step) {
        step.style.display = 'block';
    }
}

function resetForgotForm() {
    document.getElementById('forgot-email-form').reset();
    document.getElementById('forgot-verify-form').reset();
    document.getElementById('forgot-reset-form').reset();
    showForgotStep(1);
}

function updatePasswordStrength() {
    const password = document.getElementById('new-password').value;
    const strengthDiv = document.getElementById('password-strength');
    
    if (!strengthDiv) return;
    
    let strength = 0;
    let strengthText = '';
    let strengthColor = '';
    
    if (password.length >= 6) strength++;
    if (password.length >= 10) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;
    
    if (strength === 0) {
        strengthText = '';
        strengthDiv.innerHTML = '';
    } else if (strength <= 2) {
        strengthText = 'Fraca';
        strengthColor = '#ea1d2c';
    } else if (strength <= 3) {
        strengthText = 'Média';
        strengthColor = '#ff9500';
    } else {
        strengthText = 'Forte';
        strengthColor = '#00ab63';
    }
    
    if (strengthText) {
        strengthDiv.innerHTML = `<span style="color: ${strengthColor};">Força: ${strengthText}</span>`;
    }
}

// Chamar setup ao carregar
document.addEventListener('DOMContentLoaded', () => {
    setupForgotPasswordModal();
});
