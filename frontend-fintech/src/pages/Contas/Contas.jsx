import { useEffect, useState } from "react";
import FormularioConta from "../../components/forms/FormularioConta/FormularioConta.jsx";
import CabecalhoPagina from "../../components/layout/CabecalhoPagina/CabecalhoPagina.jsx";
import TabelaDados from "../../components/tables/TabelaDados/TabelaDados.jsx";
import { contaService } from "../../services/api.js";
import { buscarUsuarioLogado } from "../../utils/auth.js";
import { formatarMoeda } from "../../utils/formatacao.js";
import "./Contas.css";

function Contas() {
    const [contas, setContas] = useState([]);
    const [contaSelecionada, setContaSelecionada] = useState(null);
    const [erro, setErro] = useState("");
    const [carregando, setCarregando] = useState(false);

    const usuarioLogado = buscarUsuarioLogado();

    let usuarioId = null;

    if (usuarioLogado && usuarioLogado.id) {
        usuarioId = usuarioLogado.id;
    }

    function carregarDados() {
        if (!usuarioId) {
            setContas([]);
            return;
        }

        setCarregando(true);

        contaService
            .listarPorUsuario(usuarioId)
            .then((dados) => {
                setContas(dados);
            })
            .catch(() => {
                setErro("Não foi possível carregar as contas.");
            })
            .finally(() => {
                setCarregando(false);
            });
    }

    useEffect(() => {
        carregarDados();
    }, [usuarioId]);

    async function salvarConta(conta) {
        try {
            if (contaSelecionada) {
                await contaService.atualizar(contaSelecionada.id, conta);
            } else {
                await contaService.criar(conta);
            }

            setContaSelecionada(null);
            setErro("");
            carregarDados();
        } catch {
            setErro("Não foi possível salvar a conta.");
        }
    }

    async function excluirConta(id) {
        const confirmou = window.confirm("Confirma a exclusão da conta?");

        if (!confirmou) {
            return;
        }

        try {
            await contaService.remover(id);
            carregarDados();
        } catch {
            setErro("Não foi possível excluir a conta.");
        }
    }

    function cancelarEdicao() {
        setContaSelecionada(null);
    }

    const colunas = [
        { campo: "banco", titulo: "Banco" },
        { campo: "tipo", titulo: "Tipo" },
        {
            campo: "saldo",
            titulo: "Saldo inicial",
            render: (conta) => formatarMoeda(conta.saldo),
        },
    ];

    const colunasDetalhe = [
        { campo: "banco", titulo: "Banco" },
        { campo: "agencia", titulo: "Agência" },
        { campo: "numero", titulo: "Número" },
        { campo: "tipo", titulo: "Tipo" },
        {
            campo: "saldo",
            titulo: "Saldo inicial",
            render: (conta) => formatarMoeda(conta.saldo),
        },
        { campo: "status", titulo: "Status" },
    ];

    return (
        <section className="content-section pagina-contas">
            <CabecalhoPagina titulo="Contas" />

            {erro && <div className="alert error">{erro}</div>}

            {carregando && <div className="alert">Carregando dados...</div>}

            <FormularioConta
                contaSelecionada={contaSelecionada}
                usuarioLogado={usuarioLogado}
                onSubmit={salvarConta}
                onCancel={cancelarEdicao}
            />

            <TabelaDados
                colunas={colunas}
                colunasDetalhe={colunasDetalhe}
                dados={contas}
                onEditar={setContaSelecionada}
                onExcluir={excluirConta}
                mensagemVazia="Nenhuma conta encontrada."
            />
        </section>
    );
}

export default Contas;
