package br.com.fiap.fintech.service;

import br.com.fiap.fintech.model.Saldo;
import br.com.fiap.fintech.repository.SaldoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class SaldoService {

    @Autowired
    private SaldoRepository saldoRepository;

    public Optional<Saldo> buscarPorConta(Long contaId) {
        return saldoRepository.findByContaId(contaId);
    }
}
