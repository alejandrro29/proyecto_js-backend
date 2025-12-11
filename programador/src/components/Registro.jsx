import { registerUser } from "../services/api";

export default function Registro({ cambiarVista, registrar }) {

  const enviar = async (e) => {
    e.preventDefault();
    const email = e.target.email.value.trim();
    const pass = e.target.pass.value.trim();
    const rol = e.target.rol.value;

   
    const result = await registerUser(email, pass, rol);

   
    alert(result.message || "Respuesta del servidor inesperada");

    if (result.ok) {
  
      if (typeof registrar === "function") {
        registrar(email, pass, rol);
      }
  
      cambiarVista("login");
    }
  };

  return (
    <div className="container">
      <h2>Registro</h2>

      <form onSubmit={enviar}>
        <input name="email" type="email" placeholder="Email" required />
        <input name="pass" type="password" placeholder="Contraseña" required />

        <label style={{ marginTop: 10 }}>Rol</label>
        <select name="rol" defaultValue="estudiante">
          <option value="estudiante">Estudiante</option>
          <option value="profesor">Profesor</option>
        </select>

        <button type="submit">Registrar</button>
      </form>

      <button
        className="btn-secondary"
        onClick={() => cambiarVista("login")}
      >
        Volver
      </button>
    </div>
  );
}
