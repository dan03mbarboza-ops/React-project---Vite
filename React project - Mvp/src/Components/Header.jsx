import { useLocation } from "react-router-dom";

function Header() {

  const location = useLocation();

  return (
    <header className="header">

      <h2>Meu Sistema</h2>

      <p>URL atual: {location.pathname}</p>

    </header>
  );
}

export default Header;
