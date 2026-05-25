import { Link, useNavigate } from "react-router-dom";
import Navbar from "../Navbar/Navbar.jsx";
import {
    buscarUsuarioLogado,
    removerUsuarioLogado,
} from "../../../utils/auth.js";
import "./Header.css";

function Header() {
    const navigate = useNavigate();
    const usuario = buscarUsuarioLogado();

    function sair() {
        removerUsuarioLogado();
        navigate("/login");
    }

    function renderizarMenuPerfil() {
        return (
            <div className="dropdown perfil-menu">
                <button
                    className="perfil-menu-link dropdown-toggle"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                >
                    Perfil
                </button>

                <ul className="dropdown-menu perfil-menu-opcoes">
                    <li>
                        <Link className="dropdown-item" to="/perfil">
                            Ver perfil
                        </Link>
                    </li>

                    <li>
                        <button
                            className="dropdown-item text-danger"
                            type="button"
                            onClick={sair}
                        >
                            Sair
                        </button>
                    </li>
                </ul>
            </div>
        );
    }

    function renderizarNomeUsuario() {
        if (usuario && usuario.nome) {
            return usuario.nome;
        }

        return "Usuário logado";
    }

    return (
        <>
            <header className="bg-fintech cabecalho cabecalho-web px-4 py-3 d-none d-md-flex">
                <div className="brand-block">
                    <strong className="navbar-brand font-fintech text-white mb-0">
                        Fintech
                    </strong>

                    <span className="text-white">
                        {renderizarNomeUsuario()}
                    </span>
                </div>

                <div className="cabecalho-web-menu">
                    <Navbar />
                    {renderizarMenuPerfil()}
                </div>
            </header>

            <header className="bg-fintech cabecalho cabecalho-mobile px-3 py-3 d-md-none">
                <div className="brand-block">
                    <strong className="navbar-brand font-fintech text-white mb-0">
                        Fintech
                    </strong>

                    <span className="text-white">
                        {renderizarNomeUsuario()}
                    </span>
                </div>

                <div className="cabecalho-mobile-menu">
                    <Navbar />
                    {renderizarMenuPerfil()}
                </div>
            </header>
        </>
    );
}

export default Header;
