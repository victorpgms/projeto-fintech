package br.com.fiap.fintech.controller;

import br.com.fiap.fintech.dto.MovimentacaoRequest;
import br.com.fiap.fintech.model.Movimentacao;
import br.com.fiap.fintech.service.MovimentacaoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/movimentacoes")
@CrossOrigin(origins = "*")
public class MovimentacaoController {

    @Autowired
    private MovimentacaoService movimentacaoService;

    @GetMapping
    public ResponseEntity<List<Movimentacao>> listarTodos(@RequestParam(required = false) Long usuarioId) {
        List<Movimentacao> movimentacoes;

        if (usuarioId != null) {
            movimentacoes = movimentacaoService.listarPorUsuario(usuarioId);
        } else {
            movimentacoes = movimentacaoService.listarTodos();
        }

        return ResponseEntity.ok(movimentacoes);
    }

    @GetMapping("/usuario/{usuarioId}")
    public ResponseEntity<List<Movimentacao>> listarPorUsuario(@PathVariable Long usuarioId) {
        List<Movimentacao> movimentacoes = movimentacaoService.listarPorUsuario(usuarioId);
        return ResponseEntity.ok(movimentacoes);
    }

    @GetMapping("/conta/{contaId}")
    public ResponseEntity<List<Movimentacao>> listarPorConta(@PathVariable Long contaId) {
        List<Movimentacao> movimentacoes = movimentacaoService.listarPorConta(contaId);
        return ResponseEntity.ok(movimentacoes);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Movimentacao> buscarPorId(@PathVariable Long id) {
        Optional<Movimentacao> movimentacao = movimentacaoService.buscarPorId(id);

        if (movimentacao.isPresent()) {
            return ResponseEntity.ok(movimentacao.get());
        }

        return ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<Movimentacao> criar(@RequestBody MovimentacaoRequest movimentacao) {
        try {
            Movimentacao movimentacaoCriada = movimentacaoService.criar(movimentacao);
            return ResponseEntity.status(HttpStatus.CREATED).body(movimentacaoCriada);
        } catch (IllegalArgumentException erro) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<Movimentacao> atualizar(
            @PathVariable Long id,
            @RequestBody MovimentacaoRequest movimentacao
    ) {
        try {
            Optional<Movimentacao> movimentacaoAtualizada = movimentacaoService.atualizar(id, movimentacao);

            if (movimentacaoAtualizada.isPresent()) {
                return ResponseEntity.ok(movimentacaoAtualizada.get());
            }

            return ResponseEntity.notFound().build();
        } catch (IllegalArgumentException erro) {
            return ResponseEntity.badRequest().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        boolean deletou = movimentacaoService.deletar(id);

        if (deletou) {
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.notFound().build();
    }
}