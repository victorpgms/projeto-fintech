import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CardResumo from "../../components/cards/CardResumo/CardResumo.jsx";
import CabecalhoPagina from "../../components/layout/CabecalhoPagina/CabecalhoPagina.jsx";
import { contaService, movimentacaoService } from "../../services/api.js";
import { buscarUsuarioLogado } from "../../utils/auth.js";
import { formatarMoeda } from "../../utils/formatacao.js";
import { calcularResumoFinanceiro } from "../../utils/resumoFinanceiro.js";
import "./Home.css";

function Home() {
    const [resumo, setResumo] = useState({
        receitas: 0,
        despesas: 0,
        saldo: 0,
        investimentos: 0,
    });

    const [erro, setErro] = useState("");

    const usuarioLogado = buscarUsuarioLogado();

    let usuarioId = null;

    if (usuarioLogado && usuarioLogado.id) {
        usuarioId = usuarioLogado.id;
    }

    useEffect(() => {
        if (!usuarioId) {
            return;
        }

        carregarResumo();
    }, [usuarioId]);

    function carregarResumo() {
        Promise.all([
            movimentacaoService.listarPorUsuario(usuarioId),
            contaService.listarPorUsuario(usuarioId),
        ])
            .then(([movimentacoes, contas]) => {
                const saldoInicial = calcularSaldoInicial(contas);
                const resumoCalculado = calcularResumoFinanceiro(
                    movimentacoes,
                    saldoInicial,
                );

                setResumo(resumoCalculado);
                setErro("");
            })
            .catch(() => {
                setErro("Não foi possível carregar os dados da API.");
            });
    }

    function calcularSaldoInicial(contas) {
        let total = 0;

        contas.forEach((conta) => {
            total += Number(conta.saldo || 0);
        });

        return total;
    }

    return (
        <section className="content-section pagina-home">
            <CabecalhoPagina
                eyebrow="Painel inicial"
                titulo="Resumo financeiro"
            />

            {erro && <div className="alert">{erro}</div>}

            <div className="resumo-grid">
                <CardResumo
                    titulo="Receitas"
                    valor={formatarMoeda(resumo.receitas)}
                    detalhe="Total cadastrado"
                />

                <CardResumo
                    titulo="Despesas"
                    valor={formatarMoeda(resumo.despesas)}
                    detalhe="Total cadastrado"
                />

                <CardResumo
                    titulo="Saldo estimado"
                    valor={formatarMoeda(resumo.saldo)}
                    detalhe="Inclui saldo inicial"
                />

                <CardResumo
                    titulo="Investimentos"
                    valor={formatarMoeda(resumo.investimentos)}
                    detalhe="Total aplicado"
                />
            </div>

            <div className="atalhos-home">
                <Link to="/contas">Gerenciar contas</Link>
                <Link to="/movimentacoes">Gerenciar movimentações</Link>
                <Link to="/perfil">Ver perfil</Link>
            </div>
        </section>
    );
}

export default Home;
