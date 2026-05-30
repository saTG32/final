package apicalendario.core.interfaces.repositorios;

import apicalendario.core.entidades.Calendario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface CalendarioRepositorio extends JpaRepository<Calendario, Long> {
    List<Calendario> findByFechaBetweenOrderByFechaAsc(LocalDate inicio, LocalDate fin);

    void deleteByFechaBetween(LocalDate inicio, LocalDate fin);
}
