package com.noteolvides.api.auth;

import com.noteolvides.api.user.UserAccount;
import com.noteolvides.api.user.UserAccountRepository;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Base64;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserAccountRepository userAccountRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserAccountRepository userAccountRepository, PasswordEncoder passwordEncoder) {
        this.userAccountRepository = userAccountRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public LoginResponse login(LoginRequest request) {
        UserAccount account = userAccountRepository.findByEmailIgnoreCaseAndActiveTrue(request.email())
                .orElseThrow(() -> new IllegalArgumentException("Credenciales incorrectas"));

        if (!passwordEncoder.matches(request.password(), account.getPasswordHash())) {
            throw new IllegalArgumentException("Credenciales incorrectas");
        }

        String rawToken = account.getEmail() + ":" + Instant.now().getEpochSecond();
        String accessToken = Base64.getEncoder().encodeToString(rawToken.getBytes(StandardCharsets.UTF_8));

        return new LoginResponse(accessToken, "Bearer", account.getDisplayName(), "Inicio de sesión exitoso");
    }
}
