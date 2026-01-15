# 💰 MeuBanco - Aplicação Bancária Digital

Uma aplicação web completa de banco digital com todas as funcionalidades essenciais e avançadas.

## 🚀 Funcionalidades Implementadas

### ✅ Funcionalidades Básicas
- **Saldo em Conta**: Visualização do saldo com opção de ocultar/mostrar
- **PIX**: Enviar e receber PIX com diferentes tipos de chave
- **Transferência**: Transferências bancárias entre contas
- **Pagar Boleto**: Validação e pagamento de boletos
- **Empréstimo**: Simulação e contratação de empréstimos
- **Caixinhas de Investimento**: Criar e gerenciar caixinhas com metas
- **Recarga de Celular**: Recarga para todas as operadoras
- **Cartão de Crédito**: Visualização de fatura e limite

### ✅ Funcionalidades Avançadas
- **Modo Escuro/Claro**: Alternância de tema com persistência
- **Adicionar às Caixinhas**: Adicionar valores às caixinhas existentes
- **Retirar das Caixinhas**: Resgatar valores investidos
- **Excluir Caixinhas**: Remover caixinhas e resgatar valor total
- **Histórico de Transações**: Últimas 10 transações realizadas
- **Fatura Detalhada**: Visualização completa das transações do cartão
- **Pagar Fatura**: Pagamento da fatura do cartão de crédito
- **Persistência de Dados**: Todos os dados salvos no localStorage

## 📋 Como Usar

1. **Abrir a Aplicação**
   - Abra o arquivo `index.html` em qualquer navegador moderno
   - Ou use um servidor local (Live Server, http-server, etc.)

2. **Navegação**
   - Use o menu lateral para navegar entre as seções
   - Ou clique nos botões de ação rápida na página inicial

3. **Personalização**
   - Clique no ícone de lua/sol no cabeçalho para alternar o tema
   - Seus dados e preferências são salvos automaticamente

## 🎨 Recursos Visuais

- Design moderno e responsivo
- Tema claro e escuro
- Animações suaves
- Interface intuitiva
- Compatível com dispositivos móveis

## 💾 Persistência de Dados

Todos os dados são salvos automaticamente no localStorage do navegador:
- Saldo da conta
- Histórico de transações
- Caixinhas de investimento
- Fatura do cartão de crédito
- Preferência de tema

## 🔧 Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Estilos modernos com variáveis CSS e animações
- **JavaScript ES6+**: Lógica da aplicação e manipulação do DOM

## 📱 Funcionalidades Detalhadas

### PIX
- Enviar PIX por CPF, e-mail, telefone ou chave aleatória
- Receber PIX com suas chaves cadastradas
- Gerar QR Code para recebimento

### Transferência
- Transferir para qualquer banco
- Validação de dados bancários
- Histórico de transferências

### Boleto
- Validar código de barras
- Visualizar detalhes do boleto
- Pagamento instantâneo

### Empréstimo
- Simular empréstimo com diferentes parcelas
- Taxa de juros de 1,99% a.m.
- Crédito imediato na conta

### Caixinhas de Investimento
- Criar caixinhas com nome e meta
- Adicionar valores às caixinhas
- Retirar valores quando necessário
- Excluir caixinhas e resgatar total
- Visualizar progresso em relação à meta
- Rendimento simulado de 5%

### Recarga de Celular
- Recargas para Vivo, Claro, TIM e Oi
- Valores pré-definidos ou personalizados
- Confirmação instantânea

### Cartão de Crédito
- Visualizar fatura atual
- Ver limite disponível
- Histórico de transações
- Pagar fatura completa

## 🎯 Dados Iniciais

A aplicação inicia com:
- Saldo: R$ 5.000,00
- Limite do cartão: R$ 5.000,00
- Algumas transações de exemplo
- Dados do usuário padrão

## 🔒 Segurança

Esta é uma aplicação de demonstração. Em produção, seria necessário:
- Autenticação de usuário
- Criptografia de dados
- Validações no backend
- Proteção contra fraudes
- Conformidade com LGPD

## 📝 Notas

- Todos os valores e transações são simulados
- Os dados são armazenados apenas localmente no navegador
- Limpar o cache do navegador apagará todos os dados
- A aplicação funciona completamente offline após o primeiro carregamento

## 🎉 Aproveite!

Explore todas as funcionalidades e personalize como desejar. O código está bem comentado e organizado para facilitar modificações.
