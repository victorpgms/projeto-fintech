import { Fragment, useState } from "react";
import AcoesTabela from "../AcoesTabela/AcoesTabela.jsx";
import MensagemTabelaVazia from "../MensagemTabelaVazia/MensagemTabelaVazia.jsx";
import "./TabelaDados.css";

function TabelaDados({
    colunas,
    colunasDetalhe = [],
    dados,
    onEditar,
    onExcluir,
    mensagemVazia,
}) {
    const [itemAberto, setItemAberto] = useState(null);

    function alternarDetalhes(id) {
        setItemAberto((atual) => {
            if (atual === id) {
                return null;
            }

            return id;
        });
    }

    function obterValor(item, coluna) {
        if (coluna.render) {
            return coluna.render(item);
        }

        const valor = item[coluna.campo];

        if (valor) {
            return valor;
        }

        return "-";
    }

    function obterColunasDetalhe() {
        if (colunasDetalhe.length > 0) {
            return colunasDetalhe;
        }

        return colunas;
    }

    function obterTextoBotaoDetalhes(id) {
        if (itemAberto === id) {
            return "Ocultar";
        }

        return "Detalhes";
    }

    const detalhes = obterColunasDetalhe();

    return (
        <div className="bg-white p-3 principal tabela-dados">
            <table className="table table-hover align-middle mb-0">
                <thead>
                    <tr>
                        {colunas.map((coluna) => (
                            <th key={coluna.campo}>{coluna.titulo}</th>
                        ))}

                        <th>Detalhes</th>
                    </tr>
                </thead>

                <tbody>
                    {dados.length === 0 && (
                        <MensagemTabelaVazia
                            colSpan={colunas.length + 1}
                            mensagem={mensagemVazia}
                        />
                    )}

                    {dados.map((item) => (
                        <Fragment key={item.id}>
                            <tr>
                                {colunas.map((coluna) => (
                                    <td key={`${item.id}-${coluna.campo}`}>
                                        {obterValor(item, coluna)}
                                    </td>
                                ))}

                                <td>
                                    <button
                                        className="btn btn-outline-secondary btn-sm"
                                        type="button"
                                        onClick={() =>
                                            alternarDetalhes(item.id)
                                        }
                                    >
                                        {obterTextoBotaoDetalhes(item.id)}
                                    </button>
                                </td>
                            </tr>

                            {itemAberto === item.id && (
                                <tr className="tabela-dados-linha-detalhes">
                                    <td colSpan={colunas.length + 1}>
                                        <div className="tabela-dados-detalhes">
                                            <div className="tabela-dados-detalhes-grid">
                                                {detalhes.map((coluna) => (
                                                    <div
                                                        className="tabela-dados-detalhe"
                                                        key={`${item.id}-detalhe-${coluna.campo}`}
                                                    >
                                                        <span>
                                                            {coluna.titulo}
                                                        </span>

                                                        <strong>
                                                            {obterValor(
                                                                item,
                                                                coluna,
                                                            )}
                                                        </strong>
                                                    </div>
                                                ))}
                                            </div>

                                            <AcoesTabela
                                                item={item}
                                                onEditar={onEditar}
                                                onExcluir={onExcluir}
                                            />
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </Fragment>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TabelaDados;
