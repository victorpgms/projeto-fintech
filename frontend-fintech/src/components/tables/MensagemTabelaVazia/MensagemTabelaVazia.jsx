import "./MensagemTabelaVazia.css";

const MensagemTabelaVazia = ({ colSpan, mensagem }) => {
    return (
        <tr>
            <td colSpan={colSpan} className="mensagem-tabela-vazia">
                {mensagem}
            </td>
        </tr>
    );
};

export default MensagemTabelaVazia;
