package apicalendario.infraestructura.clientes;

import apicalendario.core.DTOs.FestivoDto;
import apicalendario.core.excepciones.ServicioNoDisponibleException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;

@Component
public class FestivosApiCliente {

    private final RestTemplate restTemplate;

    @Value("${festivos.api.url}")
    private String festivosApiUrl;

    public FestivosApiCliente(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    public List<FestivoDto> obtenerFestivosPorAnio(int anio) {
        String url = festivosApiUrl + "/api/festivos/" + anio;
        try {
            FestivoDto[] response = restTemplate.getForObject(url, FestivoDto[].class);
            if (response == null) {
                return Collections.emptyList();
            }
            return Arrays.asList(response);
        } catch (RestClientException ex) {
            throw new ServicioNoDisponibleException(
                    "La API de Festivos no está disponible: " + ex.getMessage()
            );
        }
    }
}
