import "./AcoesTabela.css";

function AcoesTabela({ item, onEditar, onExcluir }) {
    function editarItem() {
        onEditar(item);
    }

    function excluirItem() {
        onExcluir(item.id);
    }

    return (
        <div className="tabela-dados-acoes">
            <button
                className="btn btn-outline-secondary btn-sm"
                type="button"
                onClick={editarItem}
            >
                Editar
            </button>

            <button
                className="btn btn-outline-danger btn-sm"
                type="button"
                onClick={excluirItem}
            >
                Excluir
            </button>
        </div>
    );
}

export default AcoesTabela;
