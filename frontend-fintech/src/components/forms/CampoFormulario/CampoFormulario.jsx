import "./CampoFormulario.css";

const CampoFormulario = ({ label, children }) => {
    return (
        <label className="campo-formulario">
            {label}
            {children}
        </label>
    );
};

export default CampoFormulario;
