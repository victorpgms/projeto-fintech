export const formatarMoeda = (valor) =>
    Number(valor || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });

export const formatarData = (data) => {
    if (!data) {
        return "-";
    }

    return new Date(`${data}T00:00:00`).toLocaleDateString("pt-BR");
};

export const obterDataAtualFormulario = () => {
    return new Date().toISOString().slice(0, 10);
};
