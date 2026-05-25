import "./CardResumo.css";

const CardResumo = ({ titulo, valor, detalhe }) => {
    return (
        <article className="card-resumo bg-white principal">
            <span className="card-resumo-titulo">{titulo}</span>
            <strong className="card-resumo-valor">{valor}</strong>
            <small className="card-resumo-detalhe">{detalhe}</small>
        </article>
    );
};

export default CardResumo;
