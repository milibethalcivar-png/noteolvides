CREATE TABLE user_account (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    display_name VARCHAR(120) NOT NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE app_content (
    id BIGSERIAL PRIMARY KEY,
    content_key VARCHAR(255) NOT NULL UNIQUE,
    content_value TEXT NOT NULL
);

INSERT INTO user_account (email, password_hash, display_name, active)
VALUES (
    'demo@noteolvides.ec',
    '$2a$10$7EqJtq98hPqEX7fNZaFWoO.jMZf7oOJPfm6D/Ejko116IhVQbK5u.',
    'Demo Ecuador',
    TRUE
);

INSERT INTO app_content (content_key, content_value) VALUES
('login.badge', 'Servicios básicos Ecuador'),
('login.title', 'NoTeOlvides'),
('login.subtitle', 'Recordatorios inteligentes para luz, agua, internet y SRI.'),
('login.emailLabel', 'Correo electrónico'),
('login.passwordLabel', 'Contraseña'),
('login.submitText', 'Ingresar'),
('login.helper', 'Usuario demo: demo@noteolvides.ec | Clave: password');
