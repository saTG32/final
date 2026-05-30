package apicalendario.aplicacion.servicios;

import apicalendario.core.DTOs.FestivoDto;
import apicalendario.core.interfaces.servicios.FestivosServicio;
import apicalendario.infraestructura.clientes.FestivosApiCliente;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FestivosServicioImpl implements FestivosServicio {

    private final FestivosApiCliente festivosApiCliente;

    public FestivosServicioImpl(FestivosApiCliente festivosApiCliente) {
        this.festivosApiCliente = festivosApiCliente;
    }

    @Override
    public List<FestivoDto> obtenerFestivos(int anio) {
        return festivosApiCliente.obtenerFestivosPorAnio(anio);
    }
}
