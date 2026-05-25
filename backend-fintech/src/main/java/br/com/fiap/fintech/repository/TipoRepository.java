package br.com.fiap.fintech.repository;

import br.com.fiap.fintech.model.Tipo;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface TipoRepository extends JpaRepository<Tipo, Long> {

    Optional<Tipo> findByNmTipoIgnoreCase(String nmTipo);
}
