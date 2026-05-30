package apicalendario.core.DTOs;

import apicalendario.core.entidades.Usuario;

public class UsuarioDto {
    private Long id;
    private String usuario;
    private String nombre;
    private String roles;

    public UsuarioDto() {
    }

    public UsuarioDto(Long id, String usuario, String nombre, String roles) {
        this.id = id;
        this.usuario = usuario;
        this.nombre = nombre;
        this.roles = roles;
    }

    public static UsuarioDto fromEntity(Usuario usuario) {
        if (usuario == null) {
            return null;
        }
        return new UsuarioDto(
                usuario.getId(),
                usuario.getUsuario(),
                usuario.getNombre(),
                usuario.getRoles()
        );
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUsuario() {
        return usuario;
    }

    public void setUsuario(String usuario) {
        this.usuario = usuario;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getRoles() {
        return roles;
    }

    public void setRoles(String roles) {
        this.roles = roles;
    }
}
