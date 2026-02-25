# NoTeOlvides Ecuador

Plataforma de recordatorios de pagos para Ecuador enfocada en servicios básicos y obligaciones periódicas.

## Idea del producto (versión inicial)

**Objetivo:** evitar recargos, cortes de servicio y multas por olvidos.

### ¿Qué pagos puede recordar?
1. **Servicios básicos**: luz, agua potable, internet, telefonía móvil/fija, alícuota.
2. **Obligaciones tributarias**: IVA, Renta, Anexos y obligaciones del SRI para personas y negocios.
3. **Movilidad**: matrícula vehicular y revisión técnica.
4. **Vivienda y finanzas**: arriendo, hipoteca, tarjeta de crédito, préstamos.
5. **Educación y salud**: pensiones, seguros médicos, medicina recurrente.

### Diseño funcional
- Frontend único en **React Native + Expo** compatible con Android, iOS y Web responsive.
- Estilo "2030": gradientes oscuros, glassmorphism, micro-animaciones, feedback contextual.
- Backend en **Spring Boot** con API REST.
- BD en **PostgreSQL**.
- Todo texto visible en login se consume de la tabla `app_content` (contenido dinámico desde BD).

## Estado implementado: Login primero

### Backend
- `POST /api/auth/login`
- `GET /api/content/login`
- Migración Flyway con contenido dinámico inicial + usuario demo.

### Frontend
- Pantalla de login animada y responsive.
- Consume contenido dinámico desde backend.
- Login contra API.

## Variables backend

```bash
DB_URL=jdbc:postgresql://localhost:5432/noteolvides
DB_USER=postgres
DB_PASSWORD=postgres
PORT=8080
```

## Cómo probar lo que se hizo (paso a paso)

> Requisitos: Docker + Java 21 + Maven + Node 20+

### 1) Levantar PostgreSQL
```bash
docker compose up -d postgres
```

Verifica estado:
```bash
docker compose ps
```

### 2) Levantar backend
```bash
cd backend
mvn spring-boot:run
```

Cuando el backend esté arriba, prueba endpoints en otra terminal:

#### 2.1 Ver contenido dinámico del login
```bash
curl -s http://localhost:8080/api/content/login | jq
```

Debes ver claves como `login.title`, `login.subtitle`, etc.

#### 2.2 Probar login correcto
```bash
curl -s -X POST http://localhost:8080/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"demo@noteolvides.ec","password":"password"}' | jq
```

Debe responder con `accessToken`, `tokenType`, `displayName`.

#### 2.3 Probar login incorrecto
```bash
curl -i -X POST http://localhost:8080/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"demo@noteolvides.ec","password":"mala-clave"}'
```

Debe responder `401 Unauthorized`.

### 3) Levantar frontend (web)
```bash
cd frontend
npm install
EXPO_PUBLIC_API_URL=http://localhost:8080 npx expo start --web
```

Abre la URL local que muestra Expo (normalmente `http://localhost:19006`).

### 4) Probar flujo visual de login
- Verifica que se muestre el contenido dinámico (título/subtítulo desde backend).
- Ingresa usuario demo:
  - correo: `demo@noteolvides.ec`
  - clave: `password`
- Debe mostrar feedback de éxito: `Bienvenido Demo Ecuador`.

## Credenciales demo
- Usuario: `demo@noteolvides.ec`
- Clave: `password`

## Problemas comunes
- **Error de conexión en frontend**: confirma `EXPO_PUBLIC_API_URL`.
- **Backend no conecta a DB**: revisa `docker compose ps` y puerto `5432`.
- **CORS**: ya está habilitado para `/api/**`.
