package apicalendario.core.DTOs;

public class LoginResponseDto {
    private UsuarioDto usuario;
    private String token;

    public LoginResponseDto() {
    }

    public LoginResponseDto(UsuarioDto usuario, String token) {
        this.usuario = usuario;
        this.token = token;
    }

    public UsuarioDto getUsuario() {
        return usuario;
    }

    public void setUsuario(UsuarioDto usuario) {
        this.usuario = usuario;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }
}
