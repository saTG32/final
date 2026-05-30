package apicalendario.aplicacion.servicios;

import apicalendario.aplicacion.seguridad.SeguridadServicio;
import apicalendario.core.DTOs.LoginResponseDto;
import apicalendario.core.DTOs.UsuarioDto;
import apicalendario.core.interfaces.repositorios.UsuarioRepositorio;
import apicalendario.core.interfaces.servicios.UsuarioServicio;
import org.springframework.stereotype.Service;

@Service
public class UsuarioServicioImpl implements UsuarioServicio {

    private final UsuarioRepositorio usuarioRepositorio;
    private final SeguridadServicio seguridadServicio;

    public UsuarioServicioImpl(UsuarioRepositorio usuarioRepositorio,
                               SeguridadServicio seguridadServicio) {
        this.usuarioRepositorio = usuarioRepositorio;
        this.seguridadServicio = seguridadServicio;
    }

    @Override
    public LoginResponseDto login(String usuario, String clave) {
        return usuarioRepositorio.findByUsuario(usuario)
                .filter(u -> u.getClave().equals(clave))
                .map(u -> new LoginResponseDto(
                        UsuarioDto.fromEntity(u),
                        seguridadServicio.generarToken(u.getUsuario())
                ))
                .orElseGet(() -> new LoginResponseDto(null, null));
    }
}
