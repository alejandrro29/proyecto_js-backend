import { useState } from "react";

export default function Horarios({ usuario, reservarHorario }) {
  const [dia, setDia] = useState("");
  const [horarios, setHorarios] = useState([]);
  const [seleccionada, setSeleccionada] = useState(null);
  const [mensaje, setMensaje] = useState("");

  const generarHorarios = () => {
    const lista = [];
    // horarios entre 6:00 y 20:00 con 1.5 h clase + 10-15 min descanso -> para simplicidad, horas step 2
    for (let h = 6; h <= 20; h += 2) {
      lista.push(`${h}:00`);
    }
    setHorarios(lista);
    setSeleccionada(null);
    setMensaje("");
  };

  const reservar = () => {
    if (!dia) {
      alert("Selecciona primero un día");
      return;
    }
    if (!seleccionada) {
      alert("Selecciona un horario");
      return;
    }
    // llamar al callback del padre
    reservarHorario(usuario.email, dia, seleccionada);
    setMensaje(`Reservado: ${dia} a las ${seleccionada}`);
  };

  // Si necesita diagnóstico, mostrar solo mensaje
  if (usuario.needsDiagnosis) {
    return (
      <div style={{ marginTop: 12 }}>
        <p><strong>Próxima clase:</strong> Examen diagnóstico</p>
        <p style={{ fontSize: 13, color: "#666" }}>Debes realizar el examen diagnóstico para que se defina tu nivel.</p>
      </div>
    );
  }

  return (
    <div style={{ marginTop: 12 }}>
      <label>Día de la semana</label>
      <select value={dia} onChange={(e) => setDia(e.target.value)}>
        <option value="">Seleccionar día</option>
        <option value="Lunes">Lunes</option>
        <option value="Martes">Martes</option>
        <option value="Miércoles">Miércoles</option>
        <option value="Jueves">Jueves</option>
        <option value="Viernes">Viernes</option>
        <option value="Sábado">Sábado</option>
      </select>

      <button onClick={generarHorarios} style={{ marginTop: 8 }}>Mostrar horarios</button>

      {horarios.length > 0 && (
        <>
          <div className="horarios-grid">
            {horarios.map((h) => (
              <div
                key={h}
                className={`hora-box ${seleccionada === h ? "selected" : ""}`}
                onClick={() => setSeleccionada(h)}
              >
                {h}
              </div>
            ))}
          </div>

          <button onClick={reservar} style={{ marginTop: 12 }}>
            Reservar {seleccionada ? `(${seleccionada})` : ""}
          </button>
        </>
      )}

      {mensaje && <div className="success">{mensaje}</div>}
    </div>
  );
}
