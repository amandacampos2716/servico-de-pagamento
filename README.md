# Serviço de Pagamento

Implementação de uma classe de serviço de pagamento em JavaScript.

## Estrutura

```
├── src/
│   └── ServicoDePagamento.js   # Classe principal
├── test/
│   └── ServicoDePagamento.test.js  # Testes com Mocha + Node Assert
└── package.json
```

## Como usar

```js
const ServicoDePagamento = require('./src/ServicoDePagamento');

const servico = new ServicoDePagamento();

servico.pagar('0987-7656-3475', 'Samar', 156.87);

console.log(servico.consultarUltimoPagamento());
// {
//   codigoBarras: '0987-7656-3475',
//   empresa: 'Samar',
//   valor: 156.87,
//   categoria: 'cara'
// }
```

## Regras de negócio

- **`pagar(codigoBarras, empresa, valor)`** — registra um pagamento.
  - `categoria: 'cara'` quando `valor > 100`
  - `categoria: 'padrão'` quando `valor <= 100`
- **`consultarUltimoPagamento()`** — retorna o último pagamento ou `null` se não houver nenhum.

## Instalação e testes

```bash
npm install
npm test
```