package apicalendario.aplicacion.servicios;

import apicalendario.core.entidades.Usuario;
import apicalendario.core.interfaces.repositorios.TipoRepositorio;
import apicalendario.core.interfaces.repositorios.UsuarioRepositorio;
import jakarta.annotation.PostConstruct;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

@Component
public class InicializadorDatos {

    private final TipoRepositorio tipoRepositorio;
    private final UsuarioRepositorio usuarioRepositorio;
    private final JdbcTemplate jdbcTemplate;

    public InicializadorDatos(TipoRepositorio tipoRepositorio,
                              UsuarioRepositorio usuarioRepositorio,
                              JdbcTemplate jdbcTemplate) {
        this.tipoRepositorio = tipoRepositorio;
        this.usuarioRepositorio = usuarioRepositorio;
        this.jdbcTemplate = jdbcTemplate;
    }

    @PostConstruct
    public void inicializar() {
        if (tipoRepositorio.count() == 0) {
            jdbcTemplate.update("INSERT INTO tipo (id, tipo) VALUES (?, ?)", 1, "Dia laboral");
            jdbcTemplate.update("INSERT INTO tipo (id, tipo) VALUES (?, ?)", 2, "Fin de Semana");
            jdbcTemplate.update("INSERT INTO tipo (id, tipo) VALUES (?, ?)", 3, "Dia festivo");
            jdbcTemplate.execute("SELECT setval(pg_get_serial_sequence('tipo', 'id'), 3)");
        }

        if (usuarioRepositorio.count() == 0) {
            Usuario admin = new Usuario();
            admin.setUsuario("admin");
            admin.setNombre("Administrador");
            admin.setClave("123");
            admin.setRoles("ADMIN");
            usuarioRepositorio.save(admin);
        }
    }
}
