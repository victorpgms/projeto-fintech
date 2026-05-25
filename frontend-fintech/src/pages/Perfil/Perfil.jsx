import CabecalhoPagina from "../../components/layout/CabecalhoPagina/CabecalhoPagina.jsx";
import { buscarUsuarioLogado } from "../../utils/auth.js";
import "./Perfil.css";

function Perfil() {
    const usuario = buscarUsuarioLogado();

    function obterNomeUsuario() {
        if (usuario && usuario.nome) {
            return usuario.nome;
        }

        return "Victor Pedro";
    }

    function obterEmailUsuario() {
        if (usuario && usuario.email) {
            return usuario.email;
        }

        return "teste@fintech.com";
    }

    function obterStatusUsuario() {
        if (usuario && usuario.status) {
            return usuario.status;
        }

        return "ATIVO";
    }

    return (
        <section className="content-section pagina-perfil">
            <CabecalhoPagina titulo="Perfil" />

            <div className="bg-white p-3 principal perfil-dados">
                <div className="row">
                    <div className="col-md-4 mb-3">
                        <strong>Nome</strong>

                        <p className="mb-0">{obterNomeUsuario()}</p>
                    </div>

                    <div className="col-md-4 mb-3">
                        <strong>E-mail</strong>

                        <p className="mb-0">{obterEmailUsuario()}</p>
                    </div>

                    <div className="col-md-4 mb-3">
                        <strong>Status</strong>

                        <p className="mb-0">{obterStatusUsuario()}</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Perfil;
