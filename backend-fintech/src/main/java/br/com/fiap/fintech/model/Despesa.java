package br.com.fiap.fintech.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "T_FINT_DESPESA")
public class Despesa {

    @Id
    @Column(name = "ID_MOVIMENTACAO")
    private Long id;

    @JsonIgnore
    @OneToOne
    @MapsId
    @JoinColumn(name = "ID_MOVIMENTACAO")
    private Movimentacao movimentacao;

    @Column(name = "CATEGORIA_DESPESA", length = 100)
    private String categoriaDespesa;

    @Column(name = "DATA_DESPESA")
    private LocalDate dataDespesa;

    @Column(name = "PAGO", length = 1)
    private String pago;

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
         * A despesa usa o mesmo ID da movimentação principal.
         * Por isso o relacionamento está com @MapsId.
         */

        this.movimentacao = movimentacao;
    }

    public String getCategoriaDespesa() {
        return categoriaDespesa;
    }

    public void setCategoriaDespesa(String categoriaDespesa) {
        this.categoriaDespesa = categoriaDespesa;
    }

    public LocalDate getDataDespesa() {
        return dataDespesa;
    }

    public void setDataDespesa(LocalDate dataDespesa) {
        this.dataDespesa = dataDespesa;
    }

    public String getPago() {
        return pago;
    }

    public void setPago(String pago) {
        this.pago = pago;
    }
}