import { useEffect, useState } from "react";
import BotaoAcao from "../../buttons/BotaoAcao/BotaoAcao.jsx";
import CampoSelect from "../CampoSelect/CampoSelect.jsx";
import CampoTexto from "../CampoTexto/CampoTexto.jsx";
import "./FormularioConta.css";

const estadoInicial = {
    banco: "",
    agencia: "",
    numero: "",
    tipo: "CORRENTE",
    saldo: "",
    status: "ATIVA",
};

const opcoesTipoConta = [
    { value: "CORRENTE", label: "Corrente" },
    { value: "POUPANCA", label: "Poupança" },
    { value: "INVESTIMENTO", label: "Investimento" },
];

const opcoesStatusConta = [
    { value: "ATIVA", label: "Ativa" },
    { value: "INATIVA", label: "Inativa" },
];

function FormularioConta({
    contaSelecionada,
    usuarioLogado,
    onSubmit,
    onCancel,
}) {
    const [form, setForm] = useState(estadoInicial);

    useEffect(() => {
        if (contaSelecionada) {
            preencherFormulario(contaSelecionada);
        } else {
            setForm(estadoInicial);
        }
    }, [contaSelecionada]);

    function preencherFormulario(conta) {
        let saldo = "";

        if (conta.saldo !== null && conta.saldo !== undefined) {
            saldo = conta.saldo;
        }

        setForm({
            banco: conta.banco || "",
            agencia: conta.agencia || "",
            numero: conta.numero || "",
            tipo: conta.tipo || "CORRENTE",
            saldo: saldo,
            status: conta.status || "ATIVA",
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

        const conta = {
            banco: form.banco,
            agencia: form.agencia,
            numero: form.numero,
            tipo: form.tipo,
            saldo: Number(form.saldo || 0),
            status: form.status,
        };

        if (usuarioLogado && usuarioLogado.id) {
            conta.usuario = {
                id: usuarioLogado.id,
            };
        }

        onSubmit(conta);
    }

    let textoBotao = "Cadastrar";

    if (contaSelecionada) {
        textoBotao = "Atualizar";
    }

    return (
        <form className="form-panel formulario-conta" onSubmit={enviar}>
            <div className="form-grid">
                <CampoTexto
                    label="Banco"
                    name="banco"
                    value={form.banco}
                    onChange={alterarCampo}
                    required
                />

                <CampoTexto
                    label="Agência"
                    name="agencia"
                    value={form.agencia}
                    onChange={alterarCampo}
                />

                <CampoTexto
                    label="Número"
                    name="numero"
                    value={form.numero}
                    onChange={alterarCampo}
                    required
                />

                <CampoSelect
                    label="Tipo"
                    name="tipo"
                    value={form.tipo}
                    onChange={alterarCampo}
                    options={opcoesTipoConta}
                />

                <CampoTexto
                    label="Saldo inicial"
                    name="saldo"
                    type="number"
                    step="0.01"
                    value={form.saldo}
                    onChange={alterarCampo}
                />

                <CampoSelect
                    label="Status"
                    name="status"
                    value={form.status}
                    onChange={alterarCampo}
                    options={opcoesStatusConta}
                />
            </div>

            <div className="form-actions">
                <BotaoAcao tipo="submit">{textoBotao}</BotaoAcao>

                {contaSelecionada && (
                    <BotaoAcao variante="secundario" onClick={onCancel}>
                        Cancelar
                    </BotaoAcao>
                )}
            </div>
        </form>
    );
}

export default FormularioConta;
