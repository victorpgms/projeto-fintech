package br.com.fiap.fintech.repository;

import br.com.fiap.fintech.model.Movimentacao;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MovimentacaoRepository extends JpaRepository<Movimentacao, Long> {

    List<Movimentacao> findByContaUsuarioId(Long usuarioId);

    List<Movimentacao> findByContaId(Long contaId);
}
