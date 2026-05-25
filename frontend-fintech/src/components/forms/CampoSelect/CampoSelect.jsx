import CampoFormulario from "../CampoFormulario/CampoFormulario.jsx";
import "./CampoSelect.css";

function CampoSelect({
    label,
    name,
    value,
    onChange,
    options,
    required = false,
}) {
    return (
        <CampoFormulario label={label}>
            <select
                className="form-select"
                name={name}
                onChange={onChange}
                required={required}
                value={value}
            >
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </CampoFormulario>
    );
}

export default CampoSelect;
