import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/adm.css";

const Adm = () => {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Acesso restrito! Redirecionando para o login...");
      navigate("/");
    }
  }, [navigate]);

  const handleRegister = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/register`,
        { nome, email, senha },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Novo usuário cadastrado com sucesso!");
    } catch (error) {
      alert("Erro no cadastro. O token pode ter expirado.");
    }
  };

  return (
    <div className="adm-container">
      <div className="adm-box">
        <h2>Painel Administrativo</h2>
        <p>Cadastrar novo colaborador:</p>
        <form onSubmit={handleRegister}>
          <input type="text" placeholder="Nome Completo" onChange={(e) => setNome(e.target.value)} required />
          <input type="email" placeholder="E-mail de Acesso" onChange={(e) => setEmail(e.target.value)} required />
          <input type="password" placeholder="Senha Temporária" onChange={(e) => setSenha(e.target.value)} required />
          <button type="submit">FINALIZAR CADASTRO</button>
        </form>
      </div>
    </div>
  );
};

export default Adm;