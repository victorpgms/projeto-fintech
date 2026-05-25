import "./BotaoAcao.css";

function BotaoAcao({
    children,
    tipo = "button",
    variante = "primario",
    className = "",
    ...props
}) {
    let classes = "";

    if (variante === "primario") {
        classes = `b-adicionar botao-acao ${className}`;
    } else {
        classes = `btn btn-outline-secondary botao-acao ${className}`;
    }

    return (
        <button className={classes.trim()} type={tipo} {...props}>
            {children}
        </button>
    );
}

export default BotaoAcao;
