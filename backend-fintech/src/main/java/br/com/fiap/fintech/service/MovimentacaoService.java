package br.com.fiap.fintech.service;

import br.com.fiap.fintech.dto.MovimentacaoRequest;
import br.com.fiap.fintech.model.Conta;
import br.com.fiap.fintech.model.Movimentacao;
import br.com.fiap.fintech.model.Tipo;
import br.com.fiap.fintech.repository.ContaRepository;
import br.com.fiap.fintech.repository.MovimentacaoRepository;
import br.com.fiap.fintech.repository.TipoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class MovimentacaoService {

    @Autowired
    private MovimentacaoRepository movimentacaoRepository;

    @Autowired
    private ContaRepository contaRepository;

    @Autowired
    private TipoRepository tipoRepository;

    public List<Movimentacao> listarTodos() {
        return movimentacaoRepository.findAll();
    }

    public List<Movimentacao> listarPorUsuario(Long usuarioId) {
        return movimentacaoRepository.findByContaUsuarioId(usuarioId);
    }

    public List<Movimentacao> listarPorConta(Long contaId) {
        return movimentacaoRepository.findByContaId(contaId);
    }

    public Optional<Movimentacao> buscarPorId(Long id) {
        return movimentacaoRepository.findById(id);
    }

    public Movimentacao criar(MovimentacaoRequest dados) {
        Movimentacao movimentacao = new Movimentacao();

        copiarDados(movimentacao, dados);
        definirTipoNaCriacao(movimentacao, dados);
        preencherPadroes(movimentacao);

        return movimentacaoRepository.save(movimentacao);
    }

    public Optional<Movimentacao> atualizar(Long id, MovimentacaoRequest dados) {
        Optional<Movimentacao> movimentacaoEncontrada = movimentacaoRepository.findById(id);

        if (movimentacaoEncontrada.isEmpty()) {
            return Optional.empty();
        }

        Movimentacao movimentacaoAtual = movimentacaoEncontrada.get();

        copiarDados(movimentacaoAtual, dados);
        atualizarTipoSeInformado(movimentacaoAtual, dados);
        preencherPadroes(movimentacaoAtual);

        Movimentacao movimentacaoSalva = movimentacaoRepository.save(movimentacaoAtual);
        return Optional.of(movimentacaoSalva);
    }

    public boolean deletar(Long id) {
        Optional<Movimentacao> movimentacao = movimentacaoRepository.findById(id);

        if (movimentacao.isPresent()) {
            movimentacaoRepository.delete(movimentacao.get());
            return true;
        }

        return false;
    }

    private void copiarDados(Movimentacao movimentacao, MovimentacaoRequest dados) {
        movimentacao.setDescricao(dados.getDescricao());
        movimentacao.setValor(dados.getValor());
        movimentacao.setCategoria(dados.getCategoria());
        movimentacao.setDataMovimentacao(dados.getDataMovimentacao());
        movimentacao.setStatus(dados.getStatus());
        movimentacao.setConta(buscarConta(dados.getConta()));
    }

    private void definirTipoNaCriacao(Movimentacao movimentacao, MovimentacaoRequest dados) {
        if (dados.getTipo() == null || dados.getTipo().isBlank()) {
            throw new IllegalArgumentException("Tipo da movimentacao e obrigatorio.");
        }

        Tipo tipo = buscarTipo(dados.getTipo());
        movimentacao.setTipo(tipo);
    }

    private void atualizarTipoSeInformado(Movimentacao movimentacao, MovimentacaoRequest dados) {
        /*
         * Na edição, o tipo só muda se vier preenchido.
         * Isso evita apagar o tipo atual quando o front não manda esse campo.
         */
        if (dados.getTipo() != null && !dados.getTipo().isBlank()) {
            Tipo tipo = buscarTipo(dados.getTipo());
            movimentacao.setTipo(tipo);
        }
    }

    private Conta buscarConta(Conta conta) {
        if (conta == null || conta.getId() == null) {
            throw new IllegalArgumentException("Conta da movimentacao e obrigatoria.");
        }

        Optional<Conta> contaEncontrada = contaRepository.findById(conta.getId());

        if (contaEncontrada.isPresent()) {
            return contaEncontrada.get();
        }

        throw new IllegalArgumentException("Conta informada nao existe.");
    }

    private Tipo buscarTipo(String nomeTipo) {
        String nomeTratado = nomeTipo.trim();
        Optional<Tipo> tipoEncontrado = tipoRepository.findByNmTipoIgnoreCase(nomeTratado);

        if (tipoEncontrado.isPresent()) {
            return tipoEncontrado.get();
        }

        throw new IllegalArgumentException("Tipo de movimentacao informado nao existe.");
    }

    private void preencherPadroes(Movimentacao movimentacao) {
        if (movimentacao.getDataMovimentacao() == null) {
            movimentacao.setDataMovimentacao(LocalDate.now());
        }

        if (movimentacao.getStatus() == null || movimentacao.getStatus().isBlank()) {
            movimentacao.setStatus("ATIVA");
        }
    }
}