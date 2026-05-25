import CampoFormulario from "../CampoFormulario/CampoFormulario.jsx";
import "./CampoTexto.css";

const CampoTexto = ({
    label,
    name,
    value,
    onChange,
    type = "text",
    required = false,
    step,
}) => {
    return (
        <CampoFormulario label={label}>
            <input
                className="form-control"
                name={name}
                onChange={onChange}
                required={required}
                step={step}
                type={type}
                value={value}
            />
        </CampoFormulario>
    );
};

export default CampoTexto;
