import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BotaoAcao from "../../components/buttons/BotaoAcao/BotaoAcao.jsx";
import CampoTexto from "../../components/forms/CampoTexto/CampoTexto.jsx";
import { usuarioService } from "../../services/api.js";
import { salvarUsuarioLogado } from "../../utils/auth.js";
import "./Login.css";

function Login() {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [modoCadastro, setModoCadastro] = useState(false);
    const [novoUsuario, setNovoUsuario] = useState({
        nome: "",
        email: "",
        senha: "",
    });
    const [erro, setErro] = useState("");
    const [mensagem, setMensagem] = useState("");
    const [carregando, setCarregando] = useState(false);

    const navigate = useNavigate();

    async function autenticar(evento) {
        evento.preventDefault();

        setCarregando(true);
        setErro("");
        setMensagem("");

        try {
            const usuario = await usuarioService.login({
                email: email,
                senha: senha,
            });

            salvarUsuarioLogado(usuario);
            navigate("/home");
        } catch {
            setErro(
                "E-mail ou senha inválidos. Verifique também se o backend está rodando.",
            );
        } finally {
            setCarregando(false);
        }
    }

    function alterarEmail(evento) {
        setEmail(evento.target.value);
    }

    function alterarSenha(evento) {
        setSenha(evento.target.value);
    }

    function alterarCadastro(evento) {
        const { name, value } = evento.target;

        setNovoUsuario((atual) => {
            return {
                ...atual,
                [name]: value,
            };
        });
    }

    async function cadastrarUsuario(evento) {
        evento.preventDefault();

        setCarregando(true);
        setErro("");
        setMensagem("");

        const usuario = {
            nome: novoUsuario.nome,
            email: novoUsuario.email,
            senha: novoUsuario.senha,
            status: "ATIVO",
        };

        try {
            await usuarioService.criar(usuario);

            setEmail(novoUsuario.email);
            setSenha("");
            setNovoUsuario({
                nome: "",
                email: "",
                senha: "",
            });
            setModoCadastro(false);
            setMensagem("Usuário cadastrado com sucesso. Agora faça o login.");
        } catch {
            setErro("Não foi possível cadastrar o usuário.");
        } finally {
            setCarregando(false);
        }
    }

    function abrirCadastro() {
        setModoCadastro(true);
        setErro("");
        setMensagem("");
    }

    function voltarLogin() {
        setModoCadastro(false);
        setErro("");
    }

    function obterTextoBotaoLogin() {
        if (carregando) {
            return "Entrando...";
        }

        return "Entrar";
    }

    function obterTextoBotaoCadastro() {
        if (carregando) {
            return "Cadastrando...";
        }

        return "Cadastrar";
    }

    return (
        <section className="login-card">
            <div>
                <span className="eyebrow">FIAP - Fase 7 Integration</span>

                <h1>Fintech</h1>

                <p>
                    Organize suas contas, acompanhe suas movimentações e tenha
                    mais controle sobre sua vida financeira.
                </p>
            </div>

            {!modoCadastro && (
                <form className="login-formulario" onSubmit={autenticar}>
                    <CampoTexto
                        label="E-mail"
                        name="email"
                        type="email"
                        value={email}
                        onChange={alterarEmail}
                        required
                    />

                    <CampoTexto
                        label="Senha"
                        name="senha"
                        type="password"
                        value={senha}
                        onChange={alterarSenha}
                        required
                    />

                    {erro && <div className="alert error">{erro}</div>}

                    {mensagem && (
                        <div className="alert alert-success">{mensagem}</div>
                    )}

                    <BotaoAcao tipo="submit" disabled={carregando}>
                        {obterTextoBotaoLogin()}
                    </BotaoAcao>

                    <button
                        className="btn btn-link editar p-0 text-start login-link"
                        type="button"
                        onClick={abrirCadastro}
                    >
                        Cadastrar novo usuário
                    </button>
                </form>
            )}

            {modoCadastro && (
                <form className="login-formulario" onSubmit={cadastrarUsuario}>
                    <CampoTexto
                        label="Nome"
                        name="nome"
                        value={novoUsuario.nome}
                        onChange={alterarCadastro}
                        required
                    />

                    <CampoTexto
                        label="E-mail"
                        name="email"
                        type="email"
                        value={novoUsuario.email}
                        onChange={alterarCadastro}
                        required
                    />

                    <CampoTexto
                        label="Senha"
                        name="senha"
                        type="password"
                        value={novoUsuario.senha}
                        onChange={alterarCadastro}
                        required
                    />

                    {erro && <div className="alert error">{erro}</div>}

                    <BotaoAcao tipo="submit" disabled={carregando}>
                        {obterTextoBotaoCadastro()}
                    </BotaoAcao>

                    <BotaoAcao variante="secundario" onClick={voltarLogin}>
                        Voltar para login
                    </BotaoAcao>
                </form>
            )}
        </section>
    );
}

export default Login;
