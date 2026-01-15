# Sistema de Validadores e Limitadores de Campos

## Visão Geral

O arquivo `validators.js` fornece um sistema completo de validação e formatação automática para campos de entrada. Todos os validadores funcionam em tempo real, formatando os dados conforme o usuário digita e validando quando sai do campo.

## Como Usar

### Adicionando Validadores aos Campos

Para usar os validadores, adicione o atributo `data-format` ao campo de entrada com o tipo desejado:

```html
<!-- CPF -->
<input type="text" data-format="cpf" placeholder="000.000.000-00">

<!-- Email -->
<input type="email" data-format="email" placeholder="seu@email.com">

<!-- Telefone -->
<input type="tel" data-format="phone" placeholder="(11) 98765-4321">

<!-- Boleto -->
<input type="text" data-format="boleto" placeholder="00000.00000 00000.000000 00000.000000 0 00000000000000">

<!-- Conta Bancária -->
<input type="text" data-format="bank-account" placeholder="12345678-90">

<!-- Agência Bancária -->
<input type="text" data-format="bank-agency" placeholder="0001">

<!-- Código de Banco -->
<input type="text" data-format="bank-code" placeholder="001">

<!-- Valor Monetário -->
<input type="text" data-format="currency" placeholder="R$ 0,00">

<!-- Número Inteiro -->
<input type="text" data-format="integer" placeholder="123">

<!-- Número Decimal -->
<input type="text" data-format="decimal" data-decimals="2" placeholder="123.45">
```

## Validadores Disponíveis

### 1. CPF
**Atributo**: `data-format="cpf"`

**Formato**: XXX.XXX.XXX-XX (11 dígitos)

**Validações**:
- Aceita apenas números
- Formata automaticamente como XXX.XXX.XXX-XX
- Valida dígitos verificadores
- Rejeita CPFs com todos os dígitos iguais

**Exemplo**:
```html
<input type="text" data-format="cpf" placeholder="000.000.000-00">
```

**Entrada**: `12345678901`
**Saída**: `123.456.789-01`

---

### 2. Email
**Atributo**: `data-format="email"`

**Validações**:
- Aceita apenas caracteres válidos de email
- Converte para minúsculas
- Valida formato básico (xxx@xxx.xxx)

**Exemplo**:
```html
<input type="email" data-format="email" placeholder="seu@email.com">
```

---

### 3. Telefone
**Atributo**: `data-format="phone"`

**Formato**: (XX) XXXXX-XXXX ou (XX) XXXX-XXXX (10 ou 11 dígitos)

**Validações**:
- Aceita apenas números
- Formata automaticamente com parênteses e hífen
- Valida 10 ou 11 dígitos
- Verifica se começa com 1-9

**Exemplo**:
```html
<input type="tel" data-format="phone" placeholder="(11) 98765-4321">
```

**Entrada**: `11987654321`
**Saída**: `(11) 98765-4321`

---

### 4. Boleto
**Atributo**: `data-format="boleto"`

**Formato**: XXXXX.XXXXX XXXXX.XXXXXX XXXXX.XXXXXX X XXXXXXXXXXXXXXX (47 dígitos)

**Validações**:
- Aceita apenas números
- Formata automaticamente com pontos e espaços
- Valida 47 dígitos exatos
- Rejeita caracteres não numéricos

**Exemplo**:
```html
<input type="text" data-format="boleto" placeholder="00000.00000 00000.000000 00000.000000 0 00000000000000">
```

**Entrada**: `12345678901234567890123456789012345678901234567`
**Saída**: `12345.67890 12345.678901 23456.789012 3 45678901234567`

---

### 5. Conta Bancária
**Atributo**: `data-format="bank-account"`

**Formato**: XXXXXXXX-XX (8-10 dígitos)

**Validações**:
- Aceita apenas números e hífen
- Formata automaticamente com hífen
- Valida 8-10 dígitos

**Exemplo**:
```html
<input type="text" data-format="bank-account" placeholder="12345678-90">
```

---

### 6. Agência Bancária
**Atributo**: `data-format="bank-agency"`

**Formato**: XXXX ou XXXXX (4-5 dígitos)

**Validações**:
- Aceita apenas números
- Valida 4-5 dígitos

**Exemplo**:
```html
<input type="text" data-format="bank-agency" placeholder="0001">
```

---

### 7. Código de Banco
**Atributo**: `data-format="bank-code"`

**Formato**: XXX (3 dígitos)

**Validações**:
- Aceita apenas números
- Limita a 3 dígitos

**Exemplo**:
```html
<input type="text" data-format="bank-code" placeholder="001">
```

---

### 8. Valor Monetário
**Atributo**: `data-format="currency"`

**Formato**: R$ X.XXX,XX

**Validações**:
- Aceita apenas números
- Formata automaticamente como moeda brasileira
- Valida se é maior que 0

**Exemplo**:
```html
<input type="text" data-format="currency" placeholder="R$ 0,00">
```

**Entrada**: `150000`
**Saída**: `R$ 1.500,00`

---

### 9. Número Inteiro
**Atributo**: `data-format="integer"`

**Validações**:
- Aceita apenas números
- Sem limite de dígitos

**Exemplo**:
```html
<input type="text" data-format="integer" placeholder="123">
```

---

### 10. Número Decimal
**Atributo**: `data-format="decimal"`

**Validações**:
- Aceita números e ponto
- Limita casas decimais (padrão: 2)
- Remove múltiplos pontos

**Atributos Opcionais**:
- `data-decimals="2"` - Define o número de casas decimais

**Exemplo**:
```html
<input type="text" data-format="decimal" data-decimals="2" placeholder="123.45">
```

---

## Comportamento de Validação

### Formatação em Tempo Real
Conforme o usuário digita, o campo é formatado automaticamente:
- CPF: `12345678901` → `123.456.789-01`
- Telefone: `11987654321` → `(11) 98765-4321`
- Boleto: números são agrupados com pontos e espaços

### Validação ao Sair do Campo (onBlur)
Quando o usuário sai do campo:
1. O campo é validado
2. Se inválido, recebe a classe `input-error` (borda vermelha)
3. Uma mensagem de erro é exibida abaixo do campo
4. Se válido, a classe é removida

### Mensagens de Erro
Cada tipo de campo exibe uma mensagem de erro específica:
- CPF: "CPF inválido"
- Email: "Email inválido"
- Telefone: "Telefone inválido (10 ou 11 dígitos)"
- Boleto: "Boleto inválido (47 dígitos)"
- Conta: "Conta bancária inválida"
- Agência: "Agência inválida (4-5 dígitos)"
- Banco: "Código de banco inválido (3 dígitos)"
- Moeda: "Valor inválido"
- Decimal: "Número decimal inválido"

## Funções Disponíveis para JavaScript

### Formatação
```javascript
// CPF
formatCPF('12345678901') // '123.456.789-01'

// Telefone
formatPhone('11987654321') // '(11) 98765-4321'

// Boleto
formatBoleto('12345678901234567890123456789012345678901234567')

// Email
formatEmail('USUARIO@EMAIL.COM') // 'usuario@email.com'

// Moeda
formatCurrency('150000') // 'R$ 1.500,00'

// Decimal
formatDecimal('123.456', 2) // '123.45'
```

### Validação
```javascript
// CPF
validateCPF('123.456.789-01') // true/false

// Email
validateEmail('usuario@email.com') // true/false

// Telefone
validatePhone('(11) 98765-4321') // true/false

// Boleto
validateBoleto('12345.67890 12345.678901 23456.789012 3 45678901234567') // true/false

// Moeda
validateCurrency('R$ 1.500,00') // true/false

// Decimal
validateDecimal('123.45') // true/false
```

### Conversão de Valores
```javascript
// Obter valor numérico de moeda
getCurrencyValue('R$ 1.500,00') // 1500

// Validar chave PIX
validatePixKey('123.456.789-01', 'cpf') // true/false
validatePixKey('usuario@email.com', 'email') // true/false
validatePixKey('(11) 98765-4321', 'phone') // true/false
```

## Exemplo Completo

```html
<!DOCTYPE html>
<html>
<head>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <form>
        <div class="form-group">
            <label>CPF</label>
            <input type="text" data-format="cpf" placeholder="000.000.000-00" required>
        </div>

        <div class="form-group">
            <label>Email</label>
            <input type="email" data-format="email" placeholder="seu@email.com" required>
        </div>

        <div class="form-group">
            <label>Telefone</label>
            <input type="tel" data-format="phone" placeholder="(11) 98765-4321" required>
        </div>

        <div class="form-group">
            <label>Valor</label>
            <input type="text" data-format="currency" placeholder="R$ 0,00" required>
        </div>

        <button type="submit">Enviar</button>
    </form>

    <script src="validators.js"></script>
</body>
</html>
```

## Personalizando Validadores

Para adicionar um novo tipo de validador, edite o arquivo `validators.js`:

1. Crie uma função `formatXXX()` para formatar o valor
2. Crie uma função `validateXXX()` para validar o valor
3. Adicione o listener no `initializeValidators()`:

```javascript
// Adicionar novo validador
const customInputs = document.querySelectorAll('input[data-format="custom"]');
customInputs.forEach(input => {
    input.addEventListener('input', (e) => {
        e.target.value = formatCustom(e.target.value);
    });
    input.addEventListener('blur', (e) => {
        if (e.target.value && !validateCustom(e.target.value)) {
            e.target.classList.add('input-error');
            showFieldError(e.target, 'Valor inválido');
        } else {
            e.target.classList.remove('input-error');
            clearFieldError(e.target);
        }
    });
});
```

## Compatibilidade

- ✅ Todos os navegadores modernos (Chrome, Firefox, Safari, Edge)
- ✅ Sem dependências externas
- ✅ Funciona com HTML5 input types
- ✅ Suporte a temas dark/light

## Notas Importantes

1. **Validação Automática**: Os validadores são inicializados automaticamente quando a página carrega
2. **Sem Dependências**: Usa apenas JavaScript vanilla, sem bibliotecas externas
3. **Acessibilidade**: Mensagens de erro são exibidas abaixo do campo para melhor acessibilidade
4. **Performance**: Validação em tempo real sem impacto na performance
5. **Fallback**: Se um campo não tiver `data-format`, ele funciona normalmente sem validação

## Suporte

Se encontrar problemas:
1. Verifique se o arquivo `validators.js` está carregado
2. Abra o DevTools (F12) e procure por erros no console
3. Verifique se o atributo `data-format` está correto
4. Teste em um navegador diferente

---

**Versão**: 1.0.0  
**Data**: 15 de Janeiro de 2026  
**Status**: ✅ Pronto para Produção
