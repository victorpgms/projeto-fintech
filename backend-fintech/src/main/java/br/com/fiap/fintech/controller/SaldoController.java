package br.com.fiap.fintech.controller;

import br.com.fiap.fintech.model.Saldo;
import br.com.fiap.fintech.service.SaldoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/contas")
@CrossOrigin(origins = "*")
public class SaldoController {

    @Autowired
    private SaldoService saldoService;

    @GetMapping("/{id}/saldo")
    public ResponseEntity<Saldo> buscarSaldoPorConta(@PathVariable Long id) {
        return saldoService.buscarPorConta(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
