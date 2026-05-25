package br.com.fiap.fintech.dto;

import br.com.fiap.fintech.model.Conta;
import com.fasterxml.jackson.annotation.JsonSetter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Map;

public class MovimentacaoRequest {

    private String descricao;
    private BigDecimal valor;
    private String tipo;
    private String categoria;
    private LocalDate dataMovimentacao;
    private String status;
    private Conta conta;

    public String getDescricao() {
        return descricao;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }

    public BigDecimal getValor() {
        return valor;
    }

    public void setValor(BigDecimal valor) {
        this.valor = valor;
    }

    public String getTipo() {
        return tipo;
    }

    @JsonSetter("tipo")
    public void setTipo(Object tipo) {
        if (tipo instanceof String) {
            this.tipo = String.valueOf(tipo);
            return;
        }

        if (tipo instanceof Map<?, ?>) {
            Map<?, ?> dadosTipo = (Map<?, ?>) tipo;

            /*
             * Mantive essas opções porque o front já pode enviar o tipo
             * com nomes diferentes dependendo da tela ou do retorno da API.
             */
            Object nomeTipo = dadosTipo.get("nmTipo");

            if (nomeTipo == null) {
                nomeTipo = dadosTipo.get("tipoMovimentacao");
            }

            if (nomeTipo == null) {
                nomeTipo = dadosTipo.get("nome");
            }

            if (nomeTipo != null) {
                this.tipo = String.valueOf(nomeTipo);
            }
        }
    }

    public String getCategoria() {
        return categoria;
    }

    public void setCategoria(String categoria) {
        this.categoria = categoria;
    }

    public LocalDate getDataMovimentacao() {
        return dataMovimentacao;
    }

    public void setDataMovimentacao(LocalDate dataMovimentacao) {
        this.dataMovimentacao = dataMovimentacao;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Conta getConta() {
        return conta;
    }

    public void setConta(Conta conta) {
        this.conta = conta;
    }
}