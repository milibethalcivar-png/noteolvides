package com.noteolvides.api.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record LoginRequest(
        @Email(message = "Correo inválido")
        @NotBlank(message = "Correo requerido")
        String email,
        @NotBlank(message = "Contraseña requerida")
        String password
) {
}
