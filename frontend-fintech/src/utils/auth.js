export function salvarUsuarioLogado(usuario) {
    localStorage.setItem("fintechUsuarioLogado", JSON.stringify(usuario));
}

export function buscarUsuarioLogado() {
    const dados = localStorage.getItem("fintechUsuarioLogado");

    if (!dados) {
        return null;
    }

    try {
        return JSON.parse(dados);
    } catch {
        return null;
    }
}

export function removerUsuarioLogado() {
    localStorage.removeItem("fintechUsuarioLogado");
}
