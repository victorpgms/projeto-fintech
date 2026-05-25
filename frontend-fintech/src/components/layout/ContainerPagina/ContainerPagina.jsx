import "./ContainerPagina.css";

const ContainerPagina = ({ children, variante = "padrao" }) => {
    const classe = variante === "login" ? "login-shell" : "page-shell";

    return <main className={classe}>{children}</main>;
};

export default ContainerPagina;
