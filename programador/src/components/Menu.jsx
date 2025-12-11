import Horarios from "./Horarios";

export default function Menu({ usuario, users, programarParaEstudiante, reservarHorario, cerrarSesion }) {

  if (!usuario) return null;

  if (usuario.rol === "profesor") {
    const estudiantes = users.filter((u) => u.rol === "estudiante");
    return (
      <div className="container">
        <h2>Panel Profesor</h2>
        <p><strong>Profesor:</strong> {usuario.email}</p>
        <div style={{ marginTop: 12 }}>
          <h3>Estudiantes registrados</h3>

      
          <div className="student-list">
            {estudiantes.length === 0 && <p>No hay estudiantes registrados.</p>}
            {estudiantes.map((s) => (
              <div key={s.email} className="student-item">
                <div className="student-info">
                  <span><strong>{s.email}</strong></span>
                  <span style={{ fontSize: 13, color: "#666" }}>
                    Nivel: {s.nivel || "No definido"} | {s.needsDiagnosis ? "Pendiente: diagnóstico" : "Con nivel: " + (s.nivel || "-")}
                  </span>
                  <span style={{ fontSize: 13, color: "#666" }}>
                    Próxima clase: {s.scheduled && s.scheduled.length > 0 ? `${s.scheduled[s.scheduled.length - 1].dia} ${s.scheduled[s.scheduled.length - 1].hora}` : s.temaActual || "Sin programación"}
                  </span>
                </div>

                <div style={{ minWidth: 140 }}>

                  <button
                    onClick={() => {
                      const dia = prompt("Ingrese día (ej: Lunes):", "Lunes");
                      if (!dia) return;
                      const hora = prompt("Hora (ej: 8:00):", "8:00");
                      if (!hora) return;
                      programarParaEstudiante(s.email, dia, hora);
                      alert("Programación exitosa para " + s.email);
                    }}
                  >
                    Programar clase
                  </button>
                </div>
              </div>
            ))}
          </div>

          {estudiantes.length > 0 && (
            <table className="student-table" style={{ marginTop: 20 }}>
              <thead>
                <tr>
                  <th>Correo</th>
                  <th>Nivel</th>
                  <th>Tema actual</th>
                  <th>Clases Programadas</th>
                </tr>
              </thead>

              <tbody>
                {estudiantes.map((s) => (
                  <tr key={s.email}>
                    <td>{s.email}</td>
                    <td>{s.nivel || "No definido"}</td>
                    <td>{s.temaActual || "No definido"}</td>

                    <td>
                      {s.scheduled && s.scheduled.length > 0 ? (
                        s.scheduled.map((c, i) => (
                          <div key={i}>
                            {c.dia} {c.hora}
                          </div>
                        ))
                      ) : (
                        "Sin clases"
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

        </div>

        <button style={{ marginTop: 12 }} onClick={cerrarSesion}>Cerrar sesión</button>
      </div>
    );
  }


  return (
    <div className="container">
      <h2>Panel Estudiante</h2>
      <p><strong>Estudiante:</strong> {usuario.email}</p>
      <p><strong>Próxima:</strong> {usuario.needsDiagnosis ? "Examen diagnóstico" : (usuario.scheduled && usuario.scheduled.length > 0 ? `${usuario.scheduled[usuario.scheduled.length - 1].dia} ${usuario.scheduled[usuario.scheduled.length - 1].hora}` : usuario.temaActual || "No definida")}</p>

      <Horarios usuario={usuario} reservarHorario={reservarHorario} />

      <button style={{ marginTop: 12 }} onClick={cerrarSesion}>Cerrar sesión</button>
    </div>
  );
}
