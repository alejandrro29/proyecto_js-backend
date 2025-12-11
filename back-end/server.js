const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const bcrypt = require("bcryptjs");

const app = express();
app.use(cors());
app.use(express.json());


// CONEXIÓN A MYSQL

const db = mysql.createConnection({
  host: "localhost",
  user: "root",        
  password: "",        
  database: "programador_clases"
});

db.connect((err) => {
  if (err) {
    console.log("❌ Error al conectar a MySQL:", err);
    return;
  }
  console.log("✅ Conectado a MySQL");
});


// RUTA DE PRUEBA

app.get("/", (req, res) => {
  res.send("Backend funcionando en http://localhost:3000");
});

// REGISTRO DE USUARIO

app.post("/Registro", (req, res) => {
  const { email, password, rol } = req.body;

  const hashed = bcrypt.hashSync(password, 10);

  const sql = "INSERT INTO usuarios (email, password, rol) VALUES (?, ?, ?)";
  db.query(sql, [email, hashed, rol], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Error al registrar" });
    }
    res.json({ message: "Registro exitoso" });
  });
});


// LOGIN

app.post("/Login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM usuarios WHERE email = ?";
  db.query(sql, [email], (err, results) => {
    if (err) return res.status(500).json({ message: "Error en el servidor" });
    if (results.length === 0)
      return res.status(404).json({ message: "Usuario no encontrado" });

    const usuarios = results[0];

    const valid = bcrypt.compareSync(password, user.password);
    if (!valid) return res.status(401).json({ message: "Contraseña incorrecta" });

    res.json({
      message: "Inicio de sesión exitoso",
      user: { id: user.id, email: user.email, rol: user.rol },
    });
  });
});


// SERVIDOR

app.listen(3000, () => {
  console.log("🚀 Backend corriendo en http://localhost:3000");
});
