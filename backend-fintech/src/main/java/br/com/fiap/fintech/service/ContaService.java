package br.com.fiap.fintech.service;

import br.com.fiap.fintech.model.Conta;
import br.com.fiap.fintech.model.Saldo;
import br.com.fiap.fintech.model.Usuario;
import br.com.fiap.fintech.repository.ContaRepository;
import br.com.fiap.fintech.repository.SaldoRepository;
import br.com.fiap.fintech.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class ContaService {

    @Autowired
    private ContaRepository contaRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private SaldoRepository saldoRepository;

    public List<Conta> listarTodos() {
        return contaRepository.findAll();
    }

    public List<Conta> listarPorUsuario(Long usuarioId) {
        return contaRepository.findByUsuarioId(usuarioId);
    }

    public Optional<Conta> buscarPorId(Long id) {
        return contaRepository.findById(id);
    }

    public Conta criar(Conta conta) {
        Usuario usuario = buscarUsuario(conta);
        conta.setUsuario(usuario);

        if (conta.getStatus() == null || conta.getStatus().isBlank()) {
            conta.setStatus("ATIVA");
        }

        /*
         * O saldo vem no JSON da conta, mas é salvo em outra tabela.
         * Por isso guardo o valor antes de salvar a conta.
         */
        BigDecimal saldoInformado = conta.getSaldo();

        Conta contaSalva = contaRepository.save(conta);
        salvarSaldo(contaSalva, saldoInformado);

        return contaSalva;
    }

    public Optional<Conta> atualizar(Long id, Conta conta) {
        Optional<Conta> contaEncontrada = contaRepository.findById(id);

        if (contaEncontrada.isEmpty()) {
            return Optional.empty();
        }

        Conta contaAtual = contaEncontrada.get();

        contaAtual.setBanco(conta.getBanco());
        contaAtual.setAgencia(conta.getAgencia());
        contaAtual.setNumero(conta.getNumero());
        contaAtual.setTipo(conta.getTipo());
        contaAtual.setStatus(conta.getStatus());
        contaAtual.setUsuario(buscarUsuario(conta));

        BigDecimal saldoInformado = conta.getSaldo();

        Conta contaSalva = contaRepository.save(contaAtual);
        salvarSaldo(contaSalva, saldoInformado);

        return Optional.of(contaSalva);
    }

    public boolean deletar(Long id) {
        Optional<Conta> conta = contaRepository.findById(id);

        if (conta.isPresent()) {
            contaRepository.delete(conta.get());
            return true;
        }

        return false;
    }

    private Usuario buscarUsuario(Conta conta) {
        if (conta.getUsuario() == null || conta.getUsuario().getId() == null) {
            return buscarUsuarioPadrao();
        }

        Long usuarioId = conta.getUsuario().getId();
        Optional<Usuario> usuario = usuarioRepository.findById(usuarioId);

        if (usuario.isPresent()) {
            return usuario.get();
        }

        throw new IllegalArgumentException("Usuario informado nao existe.");
    }

    private Usuario buscarUsuarioPadrao() {
        Optional<Usuario> usuarioExistente = usuarioRepository.findByEmail("teste@fintech.com");

        if (usuarioExistente.isPresent()) {
            return usuarioExistente.get();
        }

        Usuario usuario = new Usuario();
        usuario.setNome("Victor Pedro");
        usuario.setEmail("teste@fintech.com");
        usuario.setSenha("123456");
        usuario.setStatus("ATIVO");

        return usuarioRepository.save(usuario);
    }

    private void salvarSaldo(Conta conta, BigDecimal saldoInformado) {
        if (saldoInformado == null) {
            return;
        }

        Optional<Saldo> saldoExistente = saldoRepository.findByContaId(conta.getId());
        Saldo saldo;

        if (saldoExistente.isPresent()) {
            saldo = saldoExistente.get();
        } else {
            saldo = new Saldo();
            saldo.setId(saldoRepository.proximoId());
            saldo.setConta(conta);
        }

        saldo.setSaldoAtual(saldoInformado);
        saldo.setDataAtualizacao(LocalDate.now());

        Saldo saldoSalvo = saldoRepository.save(saldo);
        conta.setSaldoConta(saldoSalvo);
    }
}