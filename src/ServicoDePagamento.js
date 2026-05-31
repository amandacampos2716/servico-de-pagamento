class ServicoDePagamento {
  constructor() {
    this._pagamentos = [];
  }

  pagar(codigoBarras, empresa, valor) {
    const pagamento = {
      codigoBarras,
      empresa,
      valor,
      categoria: valor > 100 ? 'cara' : 'padrão',
    };

    this._pagamentos.push(pagamento);
    return pagamento;
  }

  consultarUltimoPagamento() {
    if (this._pagamentos.length === 0) {
      return null;
    }

    return this._pagamentos[this._pagamentos.length - 1];
  }
}

module.exports = ServicoDePagamento;