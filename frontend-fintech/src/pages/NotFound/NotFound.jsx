import { useEffect } from "react";
import { Link } from "react-router-dom";
import { removerUsuarioLogado } from "../../utils/auth.js";
import "./NotFound.css";

function NotFound() {
    useEffect(() => {
        removerUsuarioLogado();
    }, []);

    return (
        <section className="not-found">
            <span className="eyebrow">404</span>

            <h1>Página não encontrada</h1>

            <p>O endereço acessado não existe nesta aplicação.</p>

            <Link to="/login">Voltar para login</Link>
        </section>
    );
}

export default NotFound;