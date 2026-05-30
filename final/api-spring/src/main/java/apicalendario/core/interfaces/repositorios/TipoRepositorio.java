package apicalendario.core.interfaces.repositorios;

import apicalendario.core.entidades.Tipo;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface TipoRepositorio extends JpaRepository<Tipo, Long> {
    Optional<Tipo> findByTipo(String tipo);
}
