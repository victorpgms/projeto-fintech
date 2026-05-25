package br.com.fiap.fintech.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "T_FINT_MOVIMENTACAO")
public class Movimentacao {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "SEQ_FINT_MOVIMENTACAO")
    @SequenceGenerator(name = "SEQ_FINT_MOVIMENTACAO", sequenceName = "SEQ_FINT_MOVIMENTACAO", allocationSize = 1)
    @Column(name = "ID_MOVIMENTACAO")
    private Long id;

    @Column(name = "DESCRICAO", length = 150, nullable = false)
    private String descricao;

    @Column(name = "VALOR", precision = 15, scale = 2, nullable = false)
    private BigDecimal valor;

    @Column(name = "CATEGORIA", length = 60)
    private String categoria;

    @Column(name = "DATA_MOVIMENTACAO")
    private LocalDate dataMovimentacao;

    @Column(name = "STATUS", length = 20)
    private String status;

    @ManyToOne
    @JoinColumn(name = "ID_CONTA", nullable = false)
    private Conta conta;

    @ManyToOne
    @JoinColumn(name = "ID_TIPO", nullable = false)
    private Tipo tipo;

    @JsonIgnore
    @OneToOne(mappedBy = "movimentacao", cascade = CascadeType.REMOVE, orphanRemoval = true)
    private Receita receita;

    @JsonIgnore
    @OneToOne(mappedBy = "movimentacao", cascade = CascadeType.REMOVE, orphanRemoval = true)
    private Despesa despesa;

    @JsonIgnore
    @OneToOne(mappedBy = "movimentacao", cascade = CascadeType.REMOVE, orphanRemoval = true)
    private Investimento investimento;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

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

    public Tipo getTipo() {
        return tipo;
    }

    public void setTipo(Tipo tipo) {
        this.tipo = tipo;
    }

    @JsonProperty("tipoMovimentacao")
    public String getTipoMovimentacao() {
        /*
         * O front usa esse nome mais simples no JSON,
         * mas no banco o tipo fica relacionado pela tabela T_FINT_TIPO.
         */
        if (tipo != null) {
            return tipo.getNmTipo();
        }

        return null;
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

    public Receita getReceita() {
        return receita;
    }

    public void setReceita(Receita receita) {
        this.receita = receita;
    }

    public Despesa getDespesa() {
        return despesa;
    }

    public void setDespesa(Despesa despesa) {
        this.despesa = despesa;
    }

    public Investimento getInvestimento() {
        return investimento;
    }

    public void setInvestimento(Investimento investimento) {
        this.investimento = investimento;
    }
}