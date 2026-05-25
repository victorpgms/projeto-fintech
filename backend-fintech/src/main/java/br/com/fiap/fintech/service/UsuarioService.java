package br.com.fiap.fintech.service;

import br.com.fiap.fintech.model.Usuario;
import br.com.fiap.fintech.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    public List<Usuario> listarTodos() {
        return usuarioRepository.findAll();
    }

    public Optional<Usuario> buscarPorId(Long id) {
        return usuarioRepository.findById(id);
    }

    public Optional<Usuario> autenticar(Usuario dadosLogin) {
        Optional<Usuario> usuario = usuarioRepository.findByEmailAndSenha(
                dadosLogin.getEmail(),
                dadosLogin.getSenha()
        );

        if (usuario.isPresent()) {
            return usuario;
        }

        if ("teste@fintech.com".equals(dadosLogin.getEmail()) && "123456".equals(dadosLogin.getSenha())) {
            Usuario usuarioTeste = criarUsuarioTeste();
            return Optional.of(usuarioTeste);
        }

        return Optional.empty();
    }

    public Usuario criar(Usuario usuario) {
        if (usuario.getDataCriacao() == null) {
            usuario.setDataCriacao(LocalDate.now());
        }

        if (usuario.getStatus() == null || usuario.getStatus().isBlank()) {
            usuario.setStatus("ATIVO");
        }

        return usuarioRepository.save(usuario);
    }

    public Optional<Usuario> atualizar(Long id, Usuario usuario) {
        Optional<Usuario> usuarioEncontrado = usuarioRepository.findById(id);

        if (usuarioEncontrado.isEmpty()) {
            return Optional.empty();
        }

        Usuario usuarioAtual = usuarioEncontrado.get();

        usuarioAtual.setNome(usuario.getNome());
        usuarioAtual.setEmail(usuario.getEmail());
        usuarioAtual.setSenha(usuario.getSenha());
        usuarioAtual.setStatus(usuario.getStatus());

        if (usuario.getDataCriacao() != null) {
            usuarioAtual.setDataCriacao(usuario.getDataCriacao());
        }

        Usuario usuarioSalvo = usuarioRepository.save(usuarioAtual);
        return Optional.of(usuarioSalvo);
    }

    public boolean deletar(Long id) {
        Optional<Usuario> usuario = usuarioRepository.findById(id);

        if (usuario.isPresent()) {
            usuarioRepository.delete(usuario.get());
            return true;
        }

        return false;
    }

    private Usuario criarUsuarioTeste() {
        Optional<Usuario> usuarioExistente = usuarioRepository.findByEmail("teste@fintech.com");

        if (usuarioExistente.isPresent()) {
            return usuarioExistente.get();
        }

        /*
         * Usuário usado como apoio para login e testes locais do projeto.
         * Mantido aqui para não quebrar o fluxo atual do front.
         */
        Usuario usuario = new Usuario();
        usuario.setNome("Victor Pedro");
        usuario.setEmail("teste@fintech.com");
        usuario.setSenha("123456");
        usuario.setDataCriacao(LocalDate.now());
        usuario.setStatus("ATIVO");

        return usuarioRepository.save(usuario);
    }
}