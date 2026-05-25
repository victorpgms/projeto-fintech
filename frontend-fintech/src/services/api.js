const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

async function request(path, options = {}) {
    const url = `${API_URL}${path}`;

    const response = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
    });

    if (response.status === 204) {
        return null;
    }

    const textoResposta = await response.text();

    if (!response.ok) {
        const mensagemErro = textoResposta || `Erro na API: ${response.status}`;
        throw new Error(mensagemErro);
    }

    if (textoResposta) {
        return JSON.parse(textoResposta);
    }

    return null;
}

export const usuarioService = {
    listar: function () {
        return request("/usuarios");
    },

    buscar: function (id) {
        return request(`/usuarios/${id}`);
    },

    criar: function (dados) {
        return request("/usuarios", {
            method: "POST",
            body: JSON.stringify(dados),
        });
    },

    atualizar: function (id, dados) {
        return request(`/usuarios/${id}`, {
            method: "PUT",
            body: JSON.stringify(dados),
        });
    },

    remover: function (id) {
        return request(`/usuarios/${id}`, {
            method: "DELETE",
        });
    },

    login: function (dados) {
        return request("/usuarios/login", {
            method: "POST",
            body: JSON.stringify(dados),
        });
    },
};

export const contaService = {
    listar: function () {
        return request("/contas");
    },

    listarPorUsuario: function (usuarioId) {
        return request(`/contas?usuarioId=${usuarioId}`);
    },

    buscar: function (id) {
        return request(`/contas/${id}`);
    },

    criar: function (dados) {
        return request("/contas", {
            method: "POST",
            body: JSON.stringify(dados),
        });
    },

    atualizar: function (id, dados) {
        return request(`/contas/${id}`, {
            method: "PUT",
            body: JSON.stringify(dados),
        });
    },

    remover: function (id) {
        return request(`/contas/${id}`, {
            method: "DELETE",
        });
    },
};

export const movimentacaoService = {
    listar: function () {
        return request("/movimentacoes");
    },

    listarPorUsuario: function (usuarioId) {
        return request(`/movimentacoes?usuarioId=${usuarioId}`);
    },

    listarPorConta: function (contaId) {
        return request(`/movimentacoes/conta/${contaId}`);
    },

    buscar: function (id) {
        return request(`/movimentacoes/${id}`);
    },

    criar: function (dados) {
        return request("/movimentacoes", {
            method: "POST",
            body: JSON.stringify(dados),
        });
    },

    atualizar: function (id, dados) {
        return request(`/movimentacoes/${id}`, {
            method: "PUT",
            body: JSON.stringify(dados),
        });
    },

    remover: function (id) {
        return request(`/movimentacoes/${id}`, {
            method: "DELETE",
        });
    },
};

export const tipoService = {
    listar: function () {
        return request("/tipos");
    },

    buscar: function (id) {
        return request(`/tipos/${id}`);
    },
};

export const saldoService = {
    buscarPorConta: function (contaId) {
        return request(`/contas/${contaId}/saldo`);
    },
};