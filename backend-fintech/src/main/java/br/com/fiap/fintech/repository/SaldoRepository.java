package br.com.fiap.fintech.repository;

import br.com.fiap.fintech.model.Saldo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Optional;

public interface SaldoRepository extends JpaRepository<Saldo, Long> {

    Optional<Saldo> findByContaId(Long contaId);

    @Query("select coalesce(max(s.id), 0) + 1 from Saldo s")
    Long proximoId();
}
