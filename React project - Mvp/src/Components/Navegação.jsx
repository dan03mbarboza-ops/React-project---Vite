import { NavLink } from "react-router-dom";

function Navegação() {

  return (
  
    <nav className="navegacao">

      <NavLink to="/home" className={location.pathname === "/cadastro" ? "active" : ""}>
        Home
      </NavLink>

      <NavLink to="/lista-itens" className={location.pathname === "/lista" ? "active" : ""} >
        Lista de itens
      </NavLink>

      <NavLink to="/cadastro-itens" className={location.pathname === "/lista" ? "active" : ""}>
        Cadastro de itens
      </NavLink>

    </nav>
  );
}

export default Navegação;
