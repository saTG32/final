package apicalendario.aplicacion.seguridad;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class SeguridadServicioTest {

    private final SeguridadServicio seguridadServicio = new SeguridadServicio();

    @Test
    void generarYValidarToken() {
        String token = seguridadServicio.generarToken("admin");

        assertNotNull(token);
        assertTrue(seguridadServicio.esTokenValido(token));
        assertEquals("admin", seguridadServicio.extraerUsuario(token));
    }

    @Test
    void rechazarTokenInvalido() {
        assertFalse(seguridadServicio.esTokenValido("token.invalido"));
    }
}
