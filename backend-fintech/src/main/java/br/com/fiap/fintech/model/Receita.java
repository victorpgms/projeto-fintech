package br.com.fiap.fintech.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

@Entity
@Table(name = "T_FINT_RECEITA")
public class Receita {

    @Id
    @Column(name = "ID_MOVIMENTACAO")
    private Long id;

    @JsonIgnore
    @OneToOne
    @MapsId
    @JoinColumn(name = "ID_MOVIMENTACAO")
    private Movimentacao movimentacao;

    @Column(name = "ORIGEM_RECEITA", length = 100)
    private String origemReceita;

    @Column(name = "REC_RECORRENTE", length = 1)
    private String recorrente;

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
         * Receita é um complemento da movimentação.
         * O ID é o mesmo por causa do relacionamento com @MapsId.
         */
        
        this.movimentacao = movimentacao;
    }

    public String getOrigemReceita() {
        return origemReceita;
    }

    public void setOrigemReceita(String origemReceita) {
        this.origemReceita = origemReceita;
    }

    public String getRecorrente() {
        return recorrente;
    }

    public void setRecorrente(String recorrente) {
        this.recorrente = recorrente;
    }
}