package apicalendario.aplicacion.servicios;

import apicalendario.aplicacion.seguridad.SeguridadServicio;
import apicalendario.core.DTOs.FestivoDto;
import apicalendario.core.DTOs.LoginResponseDto;
import apicalendario.core.DTOs.UsuarioDto;
import apicalendario.core.entidades.Calendario;
import apicalendario.core.entidades.Tipo;
import apicalendario.core.interfaces.repositorios.CalendarioRepositorio;
import apicalendario.core.interfaces.repositorios.TipoRepositorio;
import apicalendario.core.interfaces.servicios.CalendarioServicio;
import apicalendario.core.interfaces.servicios.FestivosServicio;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class CalendarioServicioImpl implements CalendarioServicio {

    private final CalendarioRepositorio calendarioRepositorio;
    private final TipoRepositorio tipoRepositorio;
    private final FestivosServicio festivosServicio;

    public CalendarioServicioImpl(CalendarioRepositorio calendarioRepositorio,
                                  TipoRepositorio tipoRepositorio,
                                  FestivosServicio festivosServicio) {
        this.calendarioRepositorio = calendarioRepositorio;
        this.tipoRepositorio = tipoRepositorio;
        this.festivosServicio = festivosServicio;
    }

    @Override
    public List<FestivoDto> obtenerFestivos(int anio) {
        return festivosServicio.obtenerFestivos(anio);
    }

    @Override
    @Transactional
    public boolean generarCalendario(int anio) {
        List<FestivoDto> festivos = festivosServicio.obtenerFestivos(anio);

        Map<LocalDate, String> festivosPorFecha = festivos.stream()
                .collect(Collectors.toMap(
                        f -> LocalDate.parse(f.getFecha()),
                        FestivoDto::getFestivo,
                        (actual, siguiente) -> actual
                ));

        Tipo tipoLaboral = tipoRepositorio.findByTipo("Dia laboral").orElseThrow();
        Tipo tipoFinSemana = tipoRepositorio.findByTipo("Fin de Semana").orElseThrow();
        Tipo tipoFestivo = tipoRepositorio.findByTipo("Dia festivo").orElseThrow();

        LocalDate inicio = LocalDate.of(anio, 1, 1);
        LocalDate fin = LocalDate.of(anio, 12, 31);
        calendarioRepositorio.deleteByFechaBetween(inicio, fin);

        LocalDate cursor = inicio;
        while (!cursor.isAfter(fin)) {
            Calendario dia = new Calendario();
            dia.setFecha(cursor);

            DayOfWeek dow = cursor.getDayOfWeek();
            String nombreDia = traducirDia(dow);

            if (festivosPorFecha.containsKey(cursor)) {
                dia.setTipo(tipoFestivo);
                dia.setDescripcion(festivosPorFecha.get(cursor));
            } else if (dow == DayOfWeek.SATURDAY || dow == DayOfWeek.SUNDAY) {
                dia.setTipo(tipoFinSemana);
                dia.setDescripcion(nombreDia);
            } else {
                dia.setTipo(tipoLaboral);
                dia.setDescripcion(nombreDia);
            }

            calendarioRepositorio.save(dia);
            cursor = cursor.plusDays(1);
        }

        return true;
    }

    @Override
    public List<Calendario> listarCalendario(int anio) {
        LocalDate inicio = LocalDate.of(anio, 1, 1);
        LocalDate fin = LocalDate.of(anio, 12, 31);
        return calendarioRepositorio.findByFechaBetweenOrderByFechaAsc(inicio, fin);
    }

    private String traducirDia(DayOfWeek dow) {
        return switch (dow) {
            case MONDAY -> "Lunes";
            case TUESDAY -> "Martes";
            case WEDNESDAY -> "Miércoles";
            case THURSDAY -> "Jueves";
            case FRIDAY -> "Viernes";
            case SATURDAY -> "Sábado";
            case SUNDAY -> "Domingo";
        };
    }
}
