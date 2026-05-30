package apicalendario.presentacion.controladores;

import apicalendario.core.DTOs.FestivoDto;
import apicalendario.core.entidades.Calendario;
import apicalendario.core.interfaces.servicios.CalendarioServicio;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/calendario")
public class CalendarioController {

    private final CalendarioServicio calendarioServicio;

    public CalendarioController(CalendarioServicio calendarioServicio) {
        this.calendarioServicio = calendarioServicio;
    }

    @GetMapping("/festivos/{anio}")
    public ResponseEntity<List<FestivoDto>> obtenerFestivos(@PathVariable int anio) {
        return ResponseEntity.ok(calendarioServicio.obtenerFestivos(anio));
    }

    @GetMapping("/generar/{anio}")
    public ResponseEntity<Boolean> generarCalendario(@PathVariable int anio) {
        return ResponseEntity.ok(calendarioServicio.generarCalendario(anio));
    }

    @GetMapping("/listar/{anio}")
    public ResponseEntity<List<Calendario>> listarCalendario(@PathVariable int anio) {
        return ResponseEntity.ok(calendarioServicio.listarCalendario(anio));
    }
}
