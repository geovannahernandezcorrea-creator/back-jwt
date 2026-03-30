const express = require("express");
const bcrypt = require("bcryptjs");
const cors = require("cors");

const db = require("./db");

const app = express();
app.use(express.json());
app.use(cors());


app.post("/register", async (req, res) => {
  const { login, senha } = req.body;

  const hash = await bcrypt.hash(senha, 10);

  const sql = "INSERT INTO credencial (login, senha) VALUES (?, ?)";

  db.query(sql, [login, hash], (err, result) => {
    if (err) {
      return res.status(400).json({ error: "Usuário já existe" });
    }

    res.json({ message: "Usuário criado com sucesso" });
  });
});


app.post("/login", (req, res) => {
  const { login, senha } = req.body;

  const sql = "SELECT * FROM credencial WHERE login = ?";

  db.query(sql, [login], async (err, results) => {
    if (results.length === 0) {
      return res.status(400).json({ error: "Usuário não encontrado" });
    }

    const user = results[0];

    const valid = await bcrypt.compare(senha, user.senha);

    if (!valid) {
      return res.status(400).json({ error: "Senha inválida" });
    }

    res.json({
      message: "Login realizado com sucesso",
      user: {
        id: user.id,
        login: user.login
      }
    });
  });
});

// rota (agora pública)
app.get("/admin", (req, res) => {
  res.json({
    message: "Bem-vindo ADM"
  });
});

// iniciar o servidor
app.listen(3040, () => {
  console.log("Servidor rodando em http://localhost:3040");
});