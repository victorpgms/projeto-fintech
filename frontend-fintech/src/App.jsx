import {
    BrowserRouter as Router,
    Navigate,
    Route,
    Routes,
    useLocation,
} from "react-router-dom";
import Header from "./components/layout/Header/Header.jsx";
import ContainerPagina from "./components/layout/ContainerPagina/ContainerPagina.jsx";
import Login from "./pages/Login/Login.jsx";
import Home from "./pages/Home/Home.jsx";
import Contas from "./pages/Contas/Contas.jsx";
import Movimentacoes from "./pages/Movimentacoes/Movimentacoes.jsx";
import Perfil from "./pages/Perfil/Perfil.jsx";
import NotFound from "./pages/NotFound/NotFound.jsx";
import { buscarUsuarioLogado } from "./utils/auth.js";

function AppContent() {
    const location = useLocation();
    const usuarioLogado = buscarUsuarioLogado();

    const rotasInternas = ["/home", "/contas", "/movimentacoes", "/perfil"];

    function ehRotaInterna() {
        return rotasInternas.includes(location.pathname);
    }

    function ehRotaPublica() {
        if (location.pathname === "/") {
            return true;
        }

        if (location.pathname === "/login") {
            return true;
        }

        return false;
    }

    function ehRotaInexistente() {
        if (ehRotaInterna()) {
            return false;
        }

        if (ehRotaPublica()) {
            return false;
        }

        return true;
    }

    function deveExibirHeader() {
        if (ehRotaInterna() && usuarioLogado) {
            return true;
        }

        return false;
    }

    if (ehRotaInexistente()) {
        return (
            <ContainerPagina variante="login">
                <NotFound />
            </ContainerPagina>
        );
    }

    if (ehRotaInterna() && !usuarioLogado) {
        return <Navigate to="/login" replace />;
    }

    const exibirHeader = deveExibirHeader();

    let varianteContainer = "login";

    if (exibirHeader) {
        varianteContainer = "padrao";
    }

    return (
        <>
            {exibirHeader && <Header />}

            <ContainerPagina variante={varianteContainer}>
                <Routes>
                    <Route
                        path="/"
                        element={<Navigate to="/login" replace />}
                    />

                    <Route path="/login" element={<Login />} />
                    <Route path="/home" element={<Home />} />
                    <Route path="/contas" element={<Contas />} />
                    <Route path="/movimentacoes" element={<Movimentacoes />} />
                    <Route path="/perfil" element={<Perfil />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </ContainerPagina>
        </>
    );
}

function App() {
    return (
        <Router>
            <AppContent />
        </Router>
    );
}

export default App;
