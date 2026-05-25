import { useEffect, useState } from "react";
import FormularioMovimentacao from "../../components/forms/FormularioMovimentacao/FormularioMovimentacao.jsx";
import CabecalhoPagina from "../../components/layout/CabecalhoPagina/CabecalhoPagina.jsx";
import TabelaDados from "../../components/tables/TabelaDados/TabelaDados.jsx";
import { contaService, movimentacaoService } from "../../services/api.js";
import { buscarUsuarioLogado } from "../../utils/auth.js";
import { formatarData, formatarMoeda } from "../../utils/formatacao.js";
import { obterTipoMovimentacao } from "../../utils/movimentacao.js";
import "./Movimentacoes.css";

function Movimentacoes() {
    const [movimentacoes, setMovimentacoes] = useState([]);
    const [contas, setContas] = useState([]);
    const [movimentacaoSelecionada, setMovimentacaoSelecionada] = useState(null);
    const [erro, setErro] = useState("");
    const [carregando, setCarregando] = useState(false);

    const usuarioLogado = buscarUsuarioLogado();

    let usuarioId = null;

    if (usuarioLogado && usuarioLogado.id) {
        usuarioId = usuarioLogado.id;
    }

    function carregarDados() {
        if (!usuarioId) {
            setMovimentacoes([]);
            setContas([]);
            return;
        }

        setCarregando(true);

        Promise.all([
            movimentacaoService.listarPorUsuario(usuarioId),
            contaService.listarPorUsuario(usuarioId),
        ])
            .then(([movimentacoesApi, contasApi]) => {
                setMovimentacoes(movimentacoesApi);
                setContas(contasApi);
                setErro("");
            })
            .catch(() => {
                setErro("Não foi possível carregar movimentações e contas.");
            })
            .finally(() => {
                setCarregando(false);
            });
    }

    useEffect(() => {
        carregarDados();
    }, [usuarioId]);

    async function salvarMovimentacao(movimentacao) {
        try {
            if (movimentacaoSelecionada) {
                await movimentacaoService.atualizar(
                    movimentacaoSelecionada.id,
                    movimentacao,
                );
            } else {
                await movimentacaoService.criar(movimentacao);
            }

            setMovimentacaoSelecionada(null);
            setErro("");
            carregarDados();
        } catch {
            setErro("Não foi possível salvar a movimentação.");
        }
    }

    async function excluirMovimentacao(id) {
        const confirmou = window.confirm("Confirma a exclusão da movimentação?");

        if (!confirmou) {
            return;
        }

        try {
            await movimentacaoService.remover(id);
            carregarDados();
        } catch {
            setErro("Não foi possível excluir a movimentação.");
        }
    }

    function cancelarEdicao() {
        setMovimentacaoSelecionada(null);
    }

    function renderizarTipo(movimentacao) {
        const tipo = obterTipoMovimentacao(movimentacao);

        if (tipo) {
            return tipo;
        }

        return "-";
    }

    function renderizarConta(movimentacao) {
        if (movimentacao.conta) {
            return `${movimentacao.conta.banco} - ${movimentacao.conta.numero}`;
        }

        return "-";
    }

    const colunas = [
        {
            campo: "valor",
            titulo: "Valor",
            render: (movimentacao) => formatarMoeda(movimentacao.valor),
        },
        {
            campo: "tipo",
            titulo: "Tipo",
            render: renderizarTipo,
        },
        { campo: "descricao", titulo: "Descrição" },
    ];

    const colunasDetalhe = [
        { campo: "descricao", titulo: "Descrição" },
        {
            campo: "valor",
            titulo: "Valor",
            render: (movimentacao) => formatarMoeda(movimentacao.valor),
        },
        {
            campo: "tipo",
            titulo: "Tipo",
            render: renderizarTipo,
        },
        { campo: "categoria", titulo: "Categoria" },
        {
            campo: "dataMovimentacao",
            titulo: "Data",
            render: (movimentacao) => formatarData(movimentacao.dataMovimentacao),
        },
        {
            campo: "conta",
            titulo: "Conta",
            render: renderizarConta,
        },
        { campo: "status", titulo: "Status" },
    ];

    return (
        <section className="content-section pagina-movimentacoes">
            <CabecalhoPagina
                titulo="Movimentações"
                descricao="Cadastre receitas, despesas, investimentos e resgates."
            />

            {erro && (
                <div className="alert error">
                    {erro}
                </div>
            )}

            {carregando && (
                <div className="alert">
                    Carregando dados...
                </div>
            )}

            <FormularioMovimentacao
                movimentacaoSelecionada={movimentacaoSelecionada}
                contas={contas}
                onSubmit={salvarMovimentacao}
                onCancel={cancelarEdicao}
            />

            <TabelaDados
                colunas={colunas}
                colunasDetalhe={colunasDetalhe}
                dados={movimentacoes}
                onEditar={setMovimentacaoSelecionada}
                onExcluir={excluirMovimentacao}
                mensagemVazia="Nenhuma movimentação encontrada."
            />
        </section>
    );
}

export default Movimentacoes;