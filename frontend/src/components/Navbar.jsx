import { Link } from "react-router-dom";
import "../styles/navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/">Login</Link>
      <Link to="/adm">Admin</Link>
      <Link to="/contatos">Contatos</Link>
    </nav>
  );
};

export default Navbar;