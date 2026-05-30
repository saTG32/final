package apicalendario.core.interfaces.servicios;

import apicalendario.core.DTOs.FestivoDto;
import apicalendario.core.entidades.Calendario;

import java.util.List;

public interface CalendarioServicio {
    List<FestivoDto> obtenerFestivos(int anio);

    boolean generarCalendario(int anio);

    List<Calendario> listarCalendario(int anio);
}
