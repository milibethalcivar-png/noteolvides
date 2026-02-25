const BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8080';

type LoginPayload = {
  email: string;
  password: string;
};

export async function fetchLoginContent(): Promise<Record<string, string>> {
  const response = await fetch(`${BASE_URL}/api/content/login`);
  if (!response.ok) {
    throw new Error('No se pudo cargar contenido del login.');
  }
  return response.json();
}

export async function login(payload: LoginPayload) {
  const response = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || 'No se pudo iniciar sesión.');
  }

  return response.json();
}
