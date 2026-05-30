package apicalendario.core.DTOs;

import com.fasterxml.jackson.annotation.JsonProperty;

public class FestivoDto {

    @JsonProperty("festivo")
    private String festivo;

    @JsonProperty("fecha")
    private String fecha;

    public FestivoDto() {
    }

    public String getFestivo() {
        return festivo;
    }

    public void setFestivo(String festivo) {
        this.festivo = festivo;
    }

    public String getFecha() {
        return fecha;
    }

    public void setFecha(String fecha) {
        this.fecha = fecha;
    }
}
