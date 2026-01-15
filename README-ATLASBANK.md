# AtlasBank - Banco Digital Modernizado

## 🎉 Melhorias Implementadas

### 1. **Novo Branding: AtlasBank**
- Nome alterado de "MeuBanco" para "AtlasBank" em todo o site
- Logo com ícone de banco (landmark) do Lucide Icons
- Identidade visual mantida com cores roxas modernas

### 2. **Tela de Login Moderna e Responsiva**
- Design elegante com gradiente roxo no fundo
- Círculos decorativos animados
- Card centralizado com sombra e bordas arredondadas
- Campos de entrada com ícones
- Toggle para mostrar/ocultar senha
- Opção "Lembrar-me"
- Link para recuperação de senha
- Botão de criar conta
- Totalmente responsiva para mobile

### 3. **Ícones Lucide (SVG)**
Todos os emojis foram substituídos por ícones SVG profissionais do Lucide Icons:
- 🏠 → `home` (Início)
- 💸 → `arrow-right-left` (PIX)
- 🔄 → `repeat` (Transferência)
- 📄 → `file-text` (Boleto)
- 💵 → `banknote` (Empréstimo)
- 📊 → `trending-up` (Investimentos)
- 📱 → `smartphone` (Recarga)
- 💳 → `credit-card` (Cartão)
- 👁️ → `eye/eye-off` (Mostrar/Ocultar saldo)
- 🌙 → `moon/sun` (Tema escuro/claro)
- ☰ → `menu` (Menu mobile)

### 4. **Responsividade Mobile**
- Layout totalmente adaptável para celular
- Menu hambúrguer funcional
- Cards e botões otimizados para toque
- Sidebar retrátil em dispositivos móveis

### 5. **Sistema de Autenticação**
- Página de login como ponto de entrada
- Verificação de login antes de acessar a página principal
- Redirecionamento automático se não estiver logado
- Dados do usuário salvos no localStorage

## 🚀 Como Usar

### 1. **Abrir o Site**
Abra o arquivo `login.html` no navegador para começar.

### 2. **Fazer Login**
- Digite qualquer nome de usuário
- Digite qualquer senha
- Clique em "Entrar"

### 3. **Navegar pelo Site**
Após o login, você será redirecionado para a página principal (`index.html`) onde poderá:
- Ver seu saldo
- Fazer PIX
- Realizar transferências
- Pagar boletos
- Solicitar empréstimos
- Criar investimentos
- Fazer recargas
- Gerenciar cartão de crédito

## 📁 Estrutura de Arquivos

```
banco-app-modernizado/
├── login.html              # Página de login (ponto de entrada)
├── login-styles.css        # Estilos da tela de login
├── login-script.js         # JavaScript da tela de login
├── index.html              # Página principal do banco
├── styles.css              # Estilos da página principal
└── script.js               # JavaScript da página principal
```

## 🎨 Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Estilos modernos com variáveis CSS, gradientes e animações
- **JavaScript**: Lógica de aplicação e interatividade
- **Lucide Icons**: Biblioteca de ícones SVG (CDN)
- **LocalStorage**: Persistência de dados do usuário

## 🌐 Compatibilidade

- ✅ Chrome/Edge (versões recentes)
- ✅ Firefox (versões recentes)
- ✅ Safari (versões recentes)
- ✅ Dispositivos móveis (iOS/Android)

## 📱 Breakpoints Responsivos

- **Desktop**: 1024px+
- **Tablet**: 768px - 1023px
- **Mobile**: 320px - 767px

## 🔒 Segurança

⚠️ **Nota**: Este é um projeto de demonstração. Não use em produção sem implementar:
- Autenticação real com backend
- Criptografia de senhas
- Proteção contra XSS e CSRF
- HTTPS
- Validação de entrada no servidor

## 📝 Licença

Projeto educacional - Livre para uso e modificação.

---

**Desenvolvido com ❤️ para o AtlasBank**
