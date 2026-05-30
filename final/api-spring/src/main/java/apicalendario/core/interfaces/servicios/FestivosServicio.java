package apicalendario.core.interfaces.servicios;

import apicalendario.core.DTOs.FestivoDto;

import java.util.List;

public interface FestivosServicio {
    List<FestivoDto> obtenerFestivos(int anio);
}
