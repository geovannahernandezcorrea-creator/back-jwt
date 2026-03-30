import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/home.css";

const Home = () => {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const url = import.meta.env.VITE_API_URL;
      const response = await axios.post(`${url}/login`, { email, senha });
      localStorage.setItem("token", response.data.token);
      alert("Login realizado!");
      navigate("/adm");
    } catch (error) {
      alert("Erro ao logar. Verifique se o backend está na porta 3040");
    }
  };

  return (
    <div className="home-container">
      <form onSubmit={handleLogin} className="login-box">
        <h2>Login Sistema</h2>
        <input type="email" placeholder="E-mail" onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Senha" onChange={(e) => setSenha(e.target.value)} required />
        <button type="submit">Entrar</button>
      </form>
    </div>
  );
};

export default Home;