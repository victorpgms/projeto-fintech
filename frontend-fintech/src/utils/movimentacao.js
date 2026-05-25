function obterTipoMovimentacao(movimentacao) {
    if (!movimentacao) {
        return "";
    }

    if (movimentacao.tipoMovimentacao) {
        return movimentacao.tipoMovimentacao;
    }

    if (typeof movimentacao.tipo === "string") {
        return movimentacao.tipo;
    }

    if (movimentacao.tipo && movimentacao.tipo.nmTipo) {
        return movimentacao.tipo.nmTipo;
    }

    if (movimentacao.tipo && movimentacao.tipo.nome) {
        return movimentacao.tipo.nome;
    }

    return "";
}

export { obterTipoMovimentacao };
