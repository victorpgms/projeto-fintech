import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
    return (
        <nav className="main-nav">
            <NavLink to="/home">Home</NavLink>
            <NavLink to="/contas">Contas</NavLink>
            <NavLink to="/movimentacoes">Movimentações</NavLink>
        </nav>
    );
};

export default Navbar;
