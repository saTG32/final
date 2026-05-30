package apicalendario.presentacion.controladores;

import apicalendario.core.DTOs.LoginRequestDto;
import apicalendario.core.DTOs.LoginResponseDto;
import apicalendario.core.interfaces.servicios.UsuarioServicio;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    private final UsuarioServicio usuarioServicio;

    public UsuarioController(UsuarioServicio usuarioServicio) {
        this.usuarioServicio = usuarioServicio;
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponseDto> login(@RequestBody LoginRequestDto request) {
        LoginResponseDto respuesta = usuarioServicio.login(request.getUsuario(), request.getClave());
        return ResponseEntity.ok(respuesta);
    }
}
