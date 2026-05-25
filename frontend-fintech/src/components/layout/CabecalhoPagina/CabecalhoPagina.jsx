import "./CabecalhoPagina.css";

const CabecalhoPagina = ({ eyebrow, titulo, descricao }) => {
    return (
        <div className="cabecalho-pagina section-title">
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            <h1>{titulo}</h1>
            {descricao && <p className="texto-leve mb-0">{descricao}</p>}
        </div>
    );
};

export default CabecalhoPagina;
