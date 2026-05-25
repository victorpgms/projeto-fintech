import { useEffect, useState } from "react";
import BotaoAcao from "../../buttons/BotaoAcao/BotaoAcao.jsx";
import CampoSelect from "../CampoSelect/CampoSelect.jsx";
import CampoTexto from "../CampoTexto/CampoTexto.jsx";
import { obterDataAtualFormulario } from "../../../utils/formatacao.js";
import { obterTipoMovimentacao } from "../../../utils/movimentacao.js";
import "./FormularioMovimentacao.css";

function criarEstadoInicial() {
    return {
        descricao: "",
        valor: "",
        tipo: "RECEITA",
        categoria: "Outros",
        dataMovimentacao: obterDataAtualFormulario(),
        status: "ATIVA",
        contaId: "",
    };
}

const opcoesTipoMovimentacao = [
    { value: "RECEITA", label: "Receita" },
    { value: "DESPESA", label: "Despesa" },
    { value: "INVESTIMENTO", label: "Investimento" },
    { value: "RESGATE", label: "Resgate" },
];

const opcoesCategoriaMovimentacao = [
    { value: "Salário", label: "Salário" },
    { value: "Renda extra", label: "Renda extra" },
    { value: "Reembolso", label: "Reembolso" },
    { value: "Alimentação", label: "Alimentação" },
    { value: "Moradia", label: "Moradia" },
    { value: "Transporte", label: "Transporte" },
    { value: "Saúde", label: "Saúde" },
    { value: "Educação", label: "Educação" },
    { value: "Lazer", label: "Lazer" },
    { value: "Compras", label: "Compras" },
    { value: "Serviços", label: "Serviços" },
    { value: "Assinaturas", label: "Assinaturas" },
    { value: "Impostos", label: "Impostos" },
    { value: "Investimentos", label: "Investimentos" },
    { value: "Reserva de emergência", label: "Reserva de emergência" },
    { value: "Outros", label: "Outros" },
];

const opcoesStatusMovimentacao = [
    { value: "ATIVA", label: "Ativa" },
    { value: "CANCELADA", label: "Cancelada" },
];

function FormularioMovimentacao({
    movimentacaoSelecionada,
    contas,
    onSubmit,
    onCancel,
}) {
    const [form, setForm] = useState(criarEstadoInicial);

    useEffect(() => {
        if (movimentacaoSelecionada) {
            preencherFormulario(movimentacaoSelecionada);
        } else {
            setForm(criarEstadoInicial());
        }
    }, [movimentacaoSelecionada]);

    function preencherFormulario(movimentacao) {
        let valor = "";

        if (movimentacao.valor !== null && movimentacao.valor !== undefined) {
            valor = movimentacao.valor;
        }

        let tipo = obterTipoMovimentacao(movimentacao);

        if (!tipo) {
            tipo = "RECEITA";
        }

        let dataMovimentacao = movimentacao.dataMovimentacao;

        if (!dataMovimentacao) {
            dataMovimentacao = obterDataAtualFormulario();
        }

        let contaId = "";

        if (movimentacao.conta && movimentacao.conta.id) {
            contaId = movimentacao.conta.id;
        }

        setForm({
            descricao: movimentacao.descricao || "",
            valor: valor,
            tipo: tipo,
            categoria: movimentacao.categoria || "Outros",
            dataMovimentacao: dataMovimentacao,
            status: movimentacao.status || "ATIVA",
            contaId: contaId,
        });
    }

    function alterarCampo(evento) {
        const { name, value } = evento.target;

        setForm((atual) => {
            return {
                ...atual,
                [name]: value,
            };
        });
    }

    function enviar(evento) {
        evento.preventDefault();

        const movimentacao = {
            descricao: form.descricao,
            valor: Number(form.valor || 0),
            tipo: form.tipo,
            categoria: form.categoria,
            dataMovimentacao: form.dataMovimentacao || null,
            status: form.status,
            conta: {
                id: Number(form.contaId),
            },
        };

        onSubmit(movimentacao);
    }

    function montarOpcoesConta() {
        const opcoes = [{ value: "", label: "Selecione" }];

        contas.forEach((conta) => {
            opcoes.push({
                value: conta.id,
                label: `${conta.banco} - ${conta.numero}`,
            });
        });

        return opcoes;
    }

    const opcoesConta = montarOpcoesConta();

    let textoBotao = "Cadastrar";

    if (movimentacaoSelecionada) {
        textoBotao = "Atualizar";
    }

    return (
        <form className="form-panel formulario-movimentacao" onSubmit={enviar}>
            <div className="form-grid">
                <CampoTexto
                    label="Descrição"
                    name="descricao"
                    value={form.descricao}
                    onChange={alterarCampo}
                    required
                />

                <CampoTexto
                    label="Valor"
                    name="valor"
                    type="number"
                    step="0.01"
                    value={form.valor}
                    onChange={alterarCampo}
                    required
                />

                <CampoSelect
                    label="Tipo"
                    name="tipo"
                    value={form.tipo}
                    onChange={alterarCampo}
                    options={opcoesTipoMovimentacao}
                />

                <CampoSelect
                    label="Categoria"
                    name="categoria"
                    value={form.categoria}
                    onChange={alterarCampo}
                    options={opcoesCategoriaMovimentacao}
                />

                <CampoTexto
                    label="Data"
                    name="dataMovimentacao"
                    type="date"
                    value={form.dataMovimentacao}
                    onChange={alterarCampo}
                />

                <CampoSelect
                    label="Status"
                    name="status"
                    value={form.status}
                    onChange={alterarCampo}
                    options={opcoesStatusMovimentacao}
                />

                <CampoSelect
                    label="Conta"
                    name="contaId"
                    value={form.contaId}
                    onChange={alterarCampo}
                    options={opcoesConta}
                    required
                />
            </div>

            <div className="form-actions">
                <BotaoAcao tipo="submit">{textoBotao}</BotaoAcao>

                {movimentacaoSelecionada && (
                    <BotaoAcao variante="secundario" onClick={onCancel}>
                        Cancelar
                    </BotaoAcao>
                )}
            </div>
        </form>
    );
}

export default FormularioMovimentacao;
