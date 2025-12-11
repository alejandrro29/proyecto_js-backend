const API = "http://localhost:3000";

export async function registerUser(email, password, rol) {
  try {
    const res = await fetch(`${API}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, rol }),
    });
    const data = await res.json();
    return { ok: data.ok ?? res.ok, message: data.message || "Respuesta inesperada del servidor", user: data.user || null };
  } catch (error) {
    return { ok: false, message: "Error de conexión con el servidor" };
  }
}

export async function loginUser(email, password, rol) {
  try {
    const res = await fetch(`${API}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, rol }),
    });
    const data = await res.json();
    return { ok: data.ok ?? res.ok, message: data.message || "Respuesta inesperada del servidor", user: data.user || null };
  } catch (error) {
    return { ok: false, message: "Error de conexión con el servidor" };
  }
}

