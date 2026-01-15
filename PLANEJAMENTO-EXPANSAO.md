# Planejamento de Expansão - AtlasBank

## Estrutura Atual
- Projeto em HTML/CSS/JavaScript puro
- Uso de Lucide Icons para ícones
- Sistema de navegação por abas (sections)
- Estado da aplicação gerenciado via objeto `appState`
- Persistência via localStorage

## Novas Funcionalidades a Implementar

### 1. Expansão da Seção de Investimentos

#### 1.1 Renda Fixa
- CDB (Certificado de Depósito Bancário)
- LCI/LCA (Letras de Crédito)
- Tesouro Direto (Selic, Prefixado, IPCA+)
- Exibir: taxa de rendimento, prazo, valor mínimo, liquidez

#### 1.2 Renda Variável
- Ações brasileiras (B3)
- Fundos de Investimento (FIIs, Multimercado)
- ETFs
- Exibir: cotação atual, variação diária, gráfico de preço

#### 1.3 Ações com Gráficos
- Gráfico de linha com histórico de preços (Chart.js)
- Informações: preço atual, variação %, volume
- Lista de ações populares (PETR4, VALE3, ITUB4, etc.)

#### 1.4 Criptomoedas
- Bitcoin (BTC), Ethereum (ETH), outras
- Cotação em tempo real (API simulada)
- Gráfico de variação
- Compra/venda simulada

### 2. Nova Aba: Saque FGTS
- Consulta de saldo FGTS (simulado)
- Modalidades de saque:
  - Saque-aniversário
  - Compra de imóvel
  - Demissão sem justa causa
  - Aposentadoria
- Formulário de solicitação
- Histórico de saques

### 3. Nova Aba: Loteria Virtual
- Tipos de jogos:
  - Mega-Sena
  - Quina
  - Lotofácil
- Gerador de números aleatórios
- Simulação de sorteio
- Histórico de apostas
- Verificação de resultados

### 4. Nova Aba: Seguros
#### 4.1 Seguro Residencial
- Tipos: apartamento, casa
- Cobertura: incêndio, roubo, danos elétricos
- Simulador de cotação
- Contratação simulada

#### 4.2 Seguro Auto
- Dados do veículo: marca, modelo, ano
- Perfil do condutor
- Coberturas: colisão, roubo, terceiros
- Simulador de cotação
- Comparação de planos

## Estrutura de Navegação Atualizada

```
Sidebar:
- Início
- PIX
- Transferência
- Pagar Boleto
- Empréstimo
- Investimentos (expandido com sub-abas)
  - Renda Fixa
  - Renda Variável
  - Ações
  - Criptomoedas
- FGTS (novo)
- Loteria (novo)
- Seguros (novo)
  - Residencial
  - Auto
- Recarga
- Cartão de Crédito
```

## Tecnologias a Utilizar
- **Chart.js**: Para gráficos de ações e criptomoedas
- **Lucide Icons**: Manter consistência visual
- **LocalStorage**: Persistência de dados
- **CSS Grid/Flexbox**: Layout responsivo

## Dados Simulados
- Cotações de ações: valores fixos + variação aleatória
- Criptomoedas: valores de referência + variação
- FGTS: saldo simulado baseado no usuário
- Seguros: cálculo baseado em fórmulas simples
