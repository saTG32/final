package apicalendario.core.interfaces.servicios;

import apicalendario.core.DTOs.LoginResponseDto;

public interface UsuarioServicio {
    LoginResponseDto login(String usuario, String clave);
}
