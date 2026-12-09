import { useNavigate, useLocation } from "react-router-dom";

function Cadastro() {

  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div>
      <h1>Cadastro de Itens</h1>

      <p>Você está em: {location.pathname}</p>

      <button onClick={() => navigate("/")}>
        Voltar para o início
      </button>

    </div>
  );
}

export default Cadastro;