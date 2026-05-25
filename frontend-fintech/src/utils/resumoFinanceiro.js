import { obterTipoMovimentacao } from "./movimentacao.js";

function calcularResumoFinanceiro(movimentacoes, saldoInicial = 0) {
    const resumo = {
        receitas: 0,
        despesas: 0,
        saldo: Number(saldoInicial || 0),
        investimentos: 0,
    };

    movimentacoes.forEach((movimentacao) => {
        const valor = Number(movimentacao.valor || 0);
        const tipo = obterTipoMovimentacao(movimentacao).toUpperCase();

        if (tipo === "RECEITA") {
            resumo.receitas += valor;
            resumo.saldo += valor;
        }

        if (tipo === "DESPESA") {
            resumo.despesas += valor;
            resumo.saldo -= valor;
        }

        if (tipo === "INVESTIMENTO") {
            resumo.investimentos += valor;
            resumo.saldo -= valor;
        }

        if (tipo === "RESGATE") {
            resumo.investimentos -= valor;
            resumo.saldo += valor;
        }
    });

    return resumo;
}

export { calcularResumoFinanceiro };
