package br.com.fiap.fintech.service;

import br.com.fiap.fintech.model.Tipo;
import br.com.fiap.fintech.repository.TipoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TipoService {

    @Autowired
    private TipoRepository tipoRepository;

    public List<Tipo> listarTodos() {
        return tipoRepository.findAll();
    }

    public Optional<Tipo> buscarPorId(Long id) {
        return tipoRepository.findById(id);
    }
}
