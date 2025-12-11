import { useState } from "react";
import { loginUser } from "../services/api";

export default function Login({ cambiarVista, iniciarSesion, testUsers }) {
  const [modo, setModo] = useState("estudiante");

  const enviar = async (e) => {
    e.preventDefault();
    const email = e.target.email.value.trim();
    const pass = e.target.pass.value.trim();

   
    const test = testUsers.find((t) => t.email === email && t.pass === pass && t.rol === modo);
    if (test) {
      
      iniciarSesion(test);
      return;
    }

    
    const result = await loginUser(email, pass);

    if (result.ok) {
      
      iniciarSesion(result.user);
    } else {
      alert(result.message || "Error en inicio de sesión");
    }
  };

  return (
    <div className="container">
      <h2>Iniciar Sesión</h2>

      {/*Selector Estudiante / Profesor*/}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 15, gap: 10 }}>
        <button
          onClick={() => setModo("estudiante")}
          style={{
            padding: "6px 12px",
            background: modo === "estudiante" ? "#007bff" : "#ccc",
            color: modo === "estudiante" ? "#fff" : "#000",
            border: "none",
            cursor: "pointer",
            borderRadius: 6,
          }}
        >
          ESTUDIANTE
        </button>

        <button
          onClick={() => setModo("profesor")}
          style={{
            padding: "6px 12px",
            background: modo === "profesor" ? "#007bff" : "#ccc",
            color: modo === "profesor" ? "#fff" : "#000",
            border: "none",
            cursor: "pointer",
            borderRadius: 6,
          }}
        >
          PROFESOR
        </button>
      </div>

      {/*Formulario*/}
      <form onSubmit={enviar}>
        <input name="email" type="email" placeholder="Email" required />
        <input name="pass" type="password" placeholder="Contraseña" required />
        <button type="submit">Ingresar</button>
      </form>

      <p style={{ marginTop: "10px" }}>
        ¿No tienes cuenta?{" "}
        <a onClick={() => cambiarVista("registro")}>Regístrate</a>
      </p>

      {/*Usuarios de prueba*/}
      <div className="test-info">
        <strong>Usuarios de prueba</strong>
        <div>
          {testUsers.map((u) => (
            <div key={u.email}>
              {u.rol.toUpperCase()}: <b>{u.email}</b> / <b>{u.pass}</b>
            </div>
          ))}
        </div>
        <p style={{ marginTop: 6, fontSize: 13 }}>
          Usa estas credenciales para probar roles.
        </p>
      </div>
    </div>
  );
}
