package com.noteolvides.api.auth;

public record LoginResponse(
        String accessToken,
        String tokenType,
        String displayName,
        String message
) {
}
