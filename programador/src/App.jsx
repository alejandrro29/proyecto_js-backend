import { useState } from "react";
import "./index.css";

import Login from "./components/Login";
import Registro from "./components/Registro";
import Menu from "./components/Menu";

const niveles = ["A1", "A2", "B1", "B2", "C1"];
const temas = [
  "Vocabulario básico",
  "Verbos regulares",
  "Pasado simple",
  "Speaking básico",
  "Listening A2",
  "Gramática B1"
];

const randomLevel = () => niveles[Math.floor(Math.random() * niveles.length)];
const randomTema = () => temas[Math.floor(Math.random() * temas.length)];

export default function App() {
  const [vista, setVista] = useState("login");

  // === Usuarios de prueba (siempre disponibles) ===
  const testUsers = [
    {
      email: "estudiante@test.com",
      pass: "1234",
      rol: "estudiante",
      nivel: randomLevel(),
      temaActual: randomTema(),
      needsDiagnosis: false,
      scheduled: []
    },
    {
      email: "profe@test.com",
      pass: "1234",
      rol: "profesor",
      nivel: randomLevel(),
      temaActual: randomTema(),
      needsDiagnosis: false,
      scheduled: []
    },
  ];

  // users contiene testUsers + usuarios agregados en runtime (por registro)
  const [users, setUsers] = useState([...testUsers]);
  const [usuario, setUsuario] = useState(null);

  const esUsuarioDePrueba = (email) => testUsers.some(u => u.email === email);

  // iniciarSesion ahora recibe un objeto user (ya sea test o proveniente del backend)
  const iniciarSesion = (userObj) => {
    if (!userObj) {
      alert("No se recibió usuario para iniciar sesión.");
      return;
    }

    // Si es usuario de prueba, usamos tal cual
    if (esUsuarioDePrueba(userObj.email)) {
      const local = users.find(u => u.email === userObj.email);
      setUsuario(local || userObj);
      setVista("menu");
      return;
    }

    // Para usuarios reales (backend) añadimos al estado local si no existe
    const existe = users.some(u => u.email === userObj.email);
    if (!existe) {
      // guardamos una versión compatible con la app (guardamos pass vacío por seguridad)
      const nuevo = {
        email: userObj.email,
        pass: userObj.pass || "",    // backend no retorna pass; lo dejamos vacío o si lo trae, lo ponemos
        rol: userObj.rol || "estudiante",
        nivel: userObj.nivel || null,
        temaActual: userObj.temaActual || (userObj.rol === "estudiante" ? "Examen diagnóstico" : null),
        needsDiagnosis: userObj.rol === "estudiante",
        scheduled: userObj.scheduled || []
      };
      setUsers(prev => [...prev, nuevo]);
      setUsuario(nuevo);
      setVista("menu");
      return;
    }

    // Si ya existe en users, usar esa versión
    const u = users.find(x => x.email === userObj.email);
    setUsuario(u);
    setVista("menu");
  };

  // registrar: agrega el usuario al estado local (esto será llamado por Registro.jsx cuando el register en backend sea OK)
  const registrar = (email, pass, rol) => {
    if (users.find((x) => x.email === email)) {
      alert("Ya existe un usuario con ese correo.");
      return;
    }

    const nuevo = {
      email,
      pass,
      rol,
      nivel: rol === "estudiante" ? null : null,
      temaActual: rol === "estudiante" ? "Examen diagnóstico" : null,
      needsDiagnosis: rol === "estudiante",
      scheduled: [],
    };

    setUsers((s) => [...s, nuevo]);
  };

  const cerrarSesion = () => {
    setUsuario(null);
    setVista("login");
  };

  const programarParaEstudiante = (studentEmail, dia, hora) => {
    let updatedUser = null;

    setUsers((prev) =>
      prev.map((u) => {
        if (u.email !== studentEmail) return u;

        if (esUsuarioDePrueba(u.email)) {
          return { ...u, scheduled: [...u.scheduled, { dia, hora }] };
        }

        if (u.needsDiagnosis && u.temaActual === "Examen diagnóstico") {
          const next = {
            ...u,
            scheduled: [...u.scheduled, { dia, hora }],
            needsDiagnosis: false,
            temaActual: "Tema por programar"
          };
          updatedUser = next;
          return next;
        }

        const next = {
          ...u,
          scheduled: [...u.scheduled, { dia, hora }],
          temaActual: u.temaActual || "Tema por programar"
        };
        updatedUser = next;
        return next;
      })
    );

    if (usuario && usuario.email === studentEmail && updatedUser) {
      setUsuario(updatedUser);
    }
  };

  const reservarHorario = (email, dia, hora) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.email !== email) return u;

        if (esUsuarioDePrueba(email)) {
          return { ...u, scheduled: [...u.scheduled, { dia, hora }] };
        }

        if (u.needsDiagnosis && u.temaActual === "Examen diagnóstico") {
          return {
            ...u,
            scheduled: [...u.scheduled, { dia, hora }],
            needsDiagnosis: false,
            temaActual: "Tema por programar"
          };
        }

        return { ...u, scheduled: [...u.scheduled, { dia, hora }] };
      })
    );

    if (usuario && usuario.email === email) {
      if (esUsuarioDePrueba(email)) {
        setUsuario((prev) => ({ ...prev, scheduled: [...prev.scheduled, { dia, hora }] }));
        return;
      }

      if (usuario.needsDiagnosis && usuario.temaActual === "Examen diagnóstico") {
        setUsuario((prev) => ({
          ...prev,
          scheduled: [...prev.scheduled, { dia, hora }],
          needsDiagnosis: false,
          temaActual: "Tema por programar"
        }));
        return;
      }

      setUsuario((prev) => ({ ...prev, scheduled: [...prev.scheduled, { dia, hora }] }));
    }
  };

  return (
    <>
      {vista === "login" && (
        <Login
          cambiarVista={setVista}
          iniciarSesion={iniciarSesion}
          testUsers={testUsers}
        />
      )}

      {vista === "registro" && (
        <Registro cambiarVista={setVista} registrar={registrar} />
      )}

      {vista === "menu" && usuario && (
        <Menu
          usuario={usuario}
          users={users}
          programarParaEstudiante={programarParaEstudiante}
          reservarHorario={reservarHorario}
          cerrarSesion={cerrarSesion}
        />
      )}
    </>
  );
}
