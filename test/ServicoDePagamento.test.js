const assert = require('assert');
const ServicoDePagamento = require('../src/ServicoDePagamento');

describe('ServicoDePagamento', () => {
  let servico;

  beforeEach(() => {
    servico = new ServicoDePagamento();
  });

  // ─── pagar() ──────────────────────────────────────────────────────────────

  describe('pagar()', () => {
    it('deve armazenar um pagamento com as propriedades corretas', () => {
      servico.pagar('0987-7656-3475', 'Samar', 156.87);
      const ultimo = servico.consultarUltimoPagamento();

      assert.strictEqual(ultimo.codigoBarras, '0987-7656-3475');
      assert.strictEqual(ultimo.empresa, 'Samar');
      assert.strictEqual(ultimo.valor, 156.87);
    });

    it('deve classificar como "cara" quando o valor for maior que 100', () => {
      servico.pagar('1111-2222-3333', 'EmpresaA', 100.01);
      assert.strictEqual(servico.consultarUltimoPagamento().categoria, 'cara');
    });

    it('deve classificar como "padrão" quando o valor for igual a 100', () => {
      servico.pagar('1111-2222-3333', 'EmpresaB', 100.00);
      assert.strictEqual(servico.consultarUltimoPagamento().categoria, 'padrão');
    });

    it('deve classificar como "padrão" quando o valor for menor que 100', () => {
      servico.pagar('4444-5555-6666', 'EmpresaC', 56.87);
      assert.strictEqual(servico.consultarUltimoPagamento().categoria, 'padrão');
    });

    it('deve retornar o objeto do pagamento realizado', () => {
      const resultado = servico.pagar('0001-0002-0003', 'EmpresaD', 200.00);
      assert.deepStrictEqual(resultado, {
        codigoBarras: '0001-0002-0003',
        empresa: 'EmpresaD',
        valor: 200.00,
        categoria: 'cara',
      });
    });

    it('deve acumular múltiplos pagamentos na lista', () => {
      servico.pagar('0001-0001-0001', 'EmpresaE', 50.00);
      servico.pagar('0002-0002-0002', 'EmpresaF', 150.00);
      servico.pagar('0003-0003-0003', 'EmpresaG', 75.00);

      // Último deve ser o terceiro
      assert.strictEqual(servico.consultarUltimoPagamento().codigoBarras, '0003-0003-0003');
    });
  });

  // ─── consultarUltimoPagamento() ───────────────────────────────────────────

  describe('consultarUltimoPagamento()', () => {
    it('deve retornar null quando não houver pagamentos', () => {
      assert.strictEqual(servico.consultarUltimoPagamento(), null);
    });

    it('deve retornar apenas o último pagamento realizado', () => {
      servico.pagar('1111-1111-1111', 'Primeira', 30.00);
      servico.pagar('2222-2222-2222', 'Segunda', 200.00);

      const ultimo = servico.consultarUltimoPagamento();
      assert.strictEqual(ultimo.empresa, 'Segunda');
      assert.strictEqual(ultimo.codigoBarras, '2222-2222-2222');
    });

    it('deve retornar o pagamento completo com todas as propriedades', () => {
      servico.pagar('0987-7656-3475', 'Samar', 156.87);

      const ultimo = servico.consultarUltimoPagamento();
      assert.ok(Object.prototype.hasOwnProperty.call(ultimo, 'codigoBarras'));
      assert.ok(Object.prototype.hasOwnProperty.call(ultimo, 'empresa'));
      assert.ok(Object.prototype.hasOwnProperty.call(ultimo, 'valor'));
      assert.ok(Object.prototype.hasOwnProperty.call(ultimo, 'categoria'));
    });

    it('deve refletir o último pagamento após vários pagamentos', () => {
      servico.pagar('AAA', 'Alpha', 10.00);
      servico.pagar('BBB', 'Beta', 500.00);
      servico.pagar('CCC', 'Gamma', 99.99);

      const ultimo = servico.consultarUltimoPagamento();
      assert.deepStrictEqual(ultimo, {
        codigoBarras: 'CCC',
        empresa: 'Gamma',
        valor: 99.99,
        categoria: 'padrão',
      });
    });
  });
});