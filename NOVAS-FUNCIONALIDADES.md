# Novas Funcionalidades do AtlasBank

## Resumo das Implementações

Este documento descreve todas as novas funcionalidades adicionadas ao projeto AtlasBank, expandindo significativamente as capacidades do banco digital.

---

## 1. Investimentos Expandidos

### 1.1 Renda Fixa

A seção de **Renda Fixa** oferece diversos produtos de investimento de baixo risco:

#### Produtos Disponíveis:

**CDB (Certificado de Depósito Bancário)**
- **CDB Liquidez Diária**: 100% do CDI, valor mínimo R$ 100, liquidez diária
- **CDB 12 meses**: 115% do CDI, valor mínimo R$ 1.000, liquidez em 12 meses
- **LCI 24 meses**: 95% do CDI, valor mínimo R$ 5.000, liquidez em 24 meses
- **LCA 18 meses**: 98% do CDI, valor mínimo R$ 3.000, liquidez em 18 meses

**Tesouro Direto**
- **Tesouro Selic**: 100% a.a., valor mínimo R$ 50, liquidez diária
- **Tesouro Prefixado 2027**: 11.5% do CDI, valor mínimo R$ 50
- **Tesouro IPCA+ 2029**: 6.2% do CDI, valor mínimo R$ 50

#### Funcionalidades:
- Cards informativos com rentabilidade, valor mínimo, liquidez e nível de risco
- Botão "Investir" em cada produto
- Design responsivo com grid adaptável
- Indicadores visuais de risco (cores diferenciadas)

---

### 1.2 Renda Variável

A seção de **Renda Variável** apresenta fundos de investimento e ETFs:

#### Produtos Disponíveis:

**Fundos de Investimento**
- **Fundo Multimercado Premium**: 15.5% (12m), risco médio, mínimo R$ 5.000
- **Fundo de Ações Brasil**: 8.2% (12m), risco médio, mínimo R$ 1.000
- **Fundo Imobiliário FII**: 9.1% (12m), risco médio, mínimo R$ 1.000

**ETFs**
- **BOVA11 - Ibovespa**: 12.3% (12m), risco médio, mínimo R$ 100
- **SMAL11 - Small Caps**: 18.7% (12m), risco alto, mínimo R$ 100
- **IVVB11 - S&P 500**: 22.4% (12m), risco alto, mínimo R$ 3.000

#### Funcionalidades:
- Informações detalhadas de rentabilidade dos últimos 12 meses
- Classificação de risco (médio/alto)
- Interface consistente com a seção de Renda Fixa

---

### 1.3 Ações Brasileiras

Seção completa para investimento em **ações da bolsa brasileira** com gráficos interativos:

#### Ações Disponíveis:
- **PETR4** - Petrobras PN
- **VALE3** - Vale ON
- **ITUB4** - Itaú Unibanco PN
- **BBDC4** - Bradesco PN
- **ABEV3** - Ambev ON
- **WEGE3** - WEG ON
- **RENT3** - Localiza ON
- **MGLU3** - Magazine Luiza ON

#### Funcionalidades:
- **Gráfico interativo** usando Chart.js mostrando histórico de preços
- Barra de busca para filtrar ações
- Cards com informações em tempo real:
  - Preço atual
  - Variação percentual (positiva em verde, negativa em vermelho)
  - Botão "Comprar"
- Gráfico atualiza ao clicar em uma ação
- Dados simulados com variações realistas

---

### 1.4 Criptomoedas

Seção dedicada para investimento em **moedas virtuais**:

#### Criptomoedas Disponíveis:
- **Bitcoin (BTC)**: R$ 342.500,00
- **Ethereum (ETH)**: R$ 18.200,00
- **Binance Coin (BNB)**: R$ 1.850,00
- **Cardano (ADA)**: R$ 2,45
- **Solana (SOL)**: R$ 580,00
- **Polkadot (DOT)**: R$ 38,50

#### Funcionalidades:
- Gráfico interativo de preços históricos
- Barra de busca para filtrar criptomoedas
- Cards com preço atual e variação percentual
- Interface similar à seção de ações
- Botão "Comprar" para cada criptomoeda

---

## 2. Saque de FGTS

Nova aba completa para **gerenciamento e saque do FGTS**:

### Funcionalidades:

#### Visualização de Saldo
- Card destacado mostrando saldo disponível (R$ 8.500,00 simulado)
- Design com gradiente atrativo

#### Solicitação de Saque
Formulário completo com:
- **Modalidade de Saque**:
  - Saque-Aniversário
  - Compra de Imóvel
  - Demissão sem Justa Causa
  - Aposentadoria
- **Valor a Sacar**: campo numérico
- **Conta para Depósito**: seleção entre Conta Corrente ou Poupança
- Botão "Solicitar Saque"

#### Histórico de Saques
- Lista de saques anteriores
- Mensagem quando não há saques realizados

### Validações:
- Verifica se modalidade foi selecionada
- Valida se valor é maior que zero
- Confirma se valor não excede saldo disponível
- Feedback via modal de sucesso ou erro

---

## 3. Loteria Virtual

Sistema completo de **apostas em loterias** integrado ao banco:

### Modalidades Disponíveis:

#### Mega-Sena
- Escolha 6 números de 1 a 60
- Valor da aposta: R$ 5,00
- Geração automática de números aleatórios
- Números exibidos em círculos roxos estilizados

#### Quina
- Escolha 5 números de 1 a 80
- Valor da aposta: R$ 3,00
- Geração automática de números

#### Lotofácil
- Escolha 15 números de 1 a 25
- Valor da aposta: R$ 2,50
- Geração automática de números
- Exibição em grade compacta

### Funcionalidades:
- **Botão "Gerar Números"**: gera números aleatórios automaticamente
- **Botão "Apostar"**: registra a aposta e debita do saldo
- **Minhas Apostas**: histórico de apostas realizadas com:
  - Modalidade
  - Números apostados
  - Valor
  - Data e hora
- Validação de saldo antes de apostar
- Feedback via modal

---

## 4. Seguros

Sistema completo de **cotação e contratação de seguros**:

### 4.1 Seguro Residencial

#### Formulário de Cotação:
- **Tipo de Imóvel**: Apartamento ou Casa
- **Valor do Imóvel**: campo numérico
- **CEP**: campo formatado

#### Coberturas Disponíveis:
- ☑️ Incêndio
- ☑️ Roubo
- ☑️ Danos Elétricos
- ☑️ Vendaval

#### Funcionalidades:
- Cálculo automático do prêmio baseado em:
  - Tipo de imóvel (apartamento: 0.3%, casa: 0.5%)
  - Coberturas selecionadas (cada uma adiciona 0.1%)
- Botão "Simular" para calcular valor
- Validações de campos obrigatórios

---

### 4.2 Seguro Auto

#### Formulário de Cotação:
- **Marca do Veículo**: campo de texto
- **Modelo**: campo de texto
- **Ano**: campo numérico
- **Valor do Veículo**: campo numérico
- **CEP**: campo formatado

#### Coberturas Disponíveis:
- ☑️ Colisão
- ☑️ Roubo e Furto
- ☑️ Incêndio
- ☑️ Terceiros
- ☑️ Vidros

#### Funcionalidades:
- Cálculo automático considerando:
  - Taxa base de 5% do valor do veículo
  - Cada cobertura adiciona 1%
- Botão "Simular" para calcular valor
- Validações completas
- Feedback via modal com valor calculado

---

## 5. Melhorias na Interface

### Sistema de Abas
- Navegação por abas nas seções de Investimentos, Loteria e Seguros
- Indicador visual da aba ativa
- Transições suaves entre conteúdos

### Responsividade
- Todos os componentes adaptam-se a dispositivos móveis
- Grid responsivo para cards de produtos
- Gráficos ajustam-se ao tamanho da tela

### Estilos Consistentes
- Paleta de cores mantida
- Cards com hover effects
- Botões com estados visuais
- Indicadores de risco coloridos

---

## 6. Tecnologias Utilizadas

### Front-end
- **HTML5**: estrutura semântica
- **CSS3**: estilos modernos com variáveis CSS
- **JavaScript**: lógica de negócio e interatividade
- **Chart.js**: gráficos interativos para ações e criptomoedas

### Recursos
- LocalStorage para persistência de dados
- Manipulação do DOM
- Event listeners
- Validações de formulário
- Modais de feedback

---

## 7. Estrutura de Dados

### LocalStorage
O projeto utiliza LocalStorage para armazenar:
- Saldo da conta
- Investimentos realizados
- Apostas de loteria
- Histórico de saques FGTS
- Simulações de seguros

### Formato dos Dados
```javascript
// Exemplo de aposta de loteria
{
  type: "Mega-Sena",
  numbers: [2, 7, 19, 31, 37, 52],
  value: 5.00,
  date: "2026-01-12T15:30:00"
}

// Exemplo de saque FGTS
{
  modality: "Saque-Aniversário",
  value: 1000.00,
  account: "Conta Corrente AtlasBank",
  date: "2026-01-12T15:30:00"
}
```

---

## 8. Como Usar

### Acessar Investimentos
1. Faça login no sistema
2. Clique em "Investimentos" na barra lateral
3. Navegue pelas abas: Caixinhas, Renda Fixa, Renda Variável, Ações, Criptomoedas
4. Clique em "Investir" ou "Comprar" nos produtos desejados

### Solicitar Saque FGTS
1. Clique em "FGTS" na barra lateral
2. Selecione a modalidade de saque
3. Informe o valor desejado
4. Escolha a conta para depósito
5. Clique em "Solicitar Saque"

### Fazer Apostas na Loteria
1. Clique em "Loteria" na barra lateral
2. Escolha a modalidade (Mega-Sena, Quina ou Lotofácil)
3. Clique em "Gerar Números" ou escolha manualmente
4. Clique em "Apostar"
5. Confirme a operação

### Simular Seguros
1. Clique em "Seguros" na barra lateral
2. Escolha entre Residencial ou Auto
3. Preencha os dados do imóvel/veículo
4. Selecione as coberturas desejadas
5. Clique em "Simular"
6. Visualize o valor calculado

---

## 9. Próximas Melhorias Sugeridas

### Funcionalidades
- Integração com APIs reais de cotações
- Sistema de notificações push
- Histórico detalhado de investimentos
- Calculadora de rendimentos
- Comparador de produtos financeiros
- Chat de suporte

### Técnicas
- Backend com Node.js e banco de dados
- Autenticação JWT
- API REST para operações
- Testes automatizados
- CI/CD pipeline

---

## 10. Suporte

Para dúvidas ou sugestões sobre as novas funcionalidades, entre em contato através dos canais oficiais do AtlasBank.

---

**Versão**: 2.0  
**Data**: Janeiro 2026  
**Desenvolvido por**: Equipe AtlasBank
