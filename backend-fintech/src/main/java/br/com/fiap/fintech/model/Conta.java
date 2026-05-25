package br.com.fiap.fintech.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;

import java.math.BigDecimal;
import java.util.List;

@Entity
@Table(name = "T_FINT_CONTA")
public class Conta {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "SEQ_FINT_CONTA")
    @SequenceGenerator(name = "SEQ_FINT_CONTA", sequenceName = "SEQ_FINT_CONTA", allocationSize = 1)
    @Column(name = "ID_CONTA")
    private Long id;

    @Column(name = "BANCO", length = 80, nullable = false)
    private String banco;

    @Column(name = "AGENCIA", length = 20)
    private String agencia;

    @Column(name = "NUMERO", length = 30, nullable = false)
    private String numero;

    @Column(name = "TIPO", length = 30)
    private String tipo;

    @Transient
    private BigDecimal saldo;

    @Column(name = "STATUS", length = 20)
    private String status;

    @ManyToOne
    @JoinColumn(name = "ID_USUARIO", nullable = false)
    private Usuario usuario;

    @JsonIgnore
    @OneToMany(mappedBy = "conta", cascade = CascadeType.REMOVE, orphanRemoval = true)
    private List<Movimentacao> movimentacoes;

    @JsonIgnore
    @OneToOne(mappedBy = "conta", cascade = CascadeType.REMOVE, orphanRemoval = true)
    private Saldo saldoConta;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getBanco() {
        return banco;
    }

    public void setBanco(String banco) {
        this.banco = banco;
    }

    public String getAgencia() {
        return agencia;
    }

    public void setAgencia(String agencia) {
        this.agencia = agencia;
    }

    public String getNumero() {
        return numero;
    }

    public void setNumero(String numero) {
        this.numero = numero;
    }

    public String getTipo() {
        return tipo;
    }

    public void setTipo(String tipo) {
        this.tipo = tipo;
    }

    @JsonProperty("saldo")
    public BigDecimal getSaldo() {
        /*
         * O saldo fica em uma tabela separada, mas o front consome esse valor
         * como se fosse um campo direto da conta.
         */
        if (saldoConta != null) {
            BigDecimal saldoAtual = saldoConta.getSaldoAtual();

            if (saldoAtual != null) {
                return saldoAtual;
            }
        }

        return saldo;
    }

    @JsonProperty("saldo")
    public void setSaldo(BigDecimal saldo) {
        this.saldo = saldo;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Usuario getUsuario() {
        return usuario;
    }

    public void setUsuario(Usuario usuario) {
        this.usuario = usuario;
    }

    public List<Movimentacao> getMovimentacoes() {
        return movimentacoes;
    }

    public void setMovimentacoes(List<Movimentacao> movimentacoes) {
        this.movimentacoes = movimentacoes;
    }

    public Saldo getSaldoConta() {
        return saldoConta;
    }

    public void setSaldoConta(Saldo saldoConta) {
        this.saldoConta = saldoConta;
    }
}