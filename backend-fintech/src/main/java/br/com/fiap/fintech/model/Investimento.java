package br.com.fiap.fintech.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import java.math.BigDecimal;

@Entity
@Table(name = "T_FINT_INVESTIMENTO")
public class Investimento {

    @Id
    @Column(name = "ID_MOVIMENTACAO")
    private Long id;

    @JsonIgnore
    @OneToOne
    @MapsId
    @JoinColumn(name = "ID_MOVIMENTACAO")
    private Movimentacao movimentacao;

    @Column(name = "INV_TIPO_ATIVO", length = 100)
    private String tipoAtivo;

    @Column(name = "INV_INSTITUICAO", length = 100)
    private String instituicao;

    @Column(name = "INV_VL_RENDIMENTO", precision = 10, scale = 2)
    private BigDecimal valorRendimento;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Movimentacao getMovimentacao() {
        return movimentacao;
    }

    public void setMovimentacao(Movimentacao movimentacao) {

        /*
         * Investimento é tratado como um detalhe da movimentação,
         * então os dois registros compartilham o mesmo ID.
         */
        
        this.movimentacao = movimentacao;
    }

    public String getTipoAtivo() {
        return tipoAtivo;
    }

    public void setTipoAtivo(String tipoAtivo) {
        this.tipoAtivo = tipoAtivo;
    }

    public String getInstituicao() {
        return instituicao;
    }

    public void setInstituicao(String instituicao) {
        this.instituicao = instituicao;
    }

    public BigDecimal getValorRendimento() {
        return valorRendimento;
    }

    public void setValorRendimento(BigDecimal valorRendimento) {
        this.valorRendimento = valorRendimento;
    }
}