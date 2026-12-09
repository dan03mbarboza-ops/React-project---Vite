import { useNavigate } from "react-router-dom";
import "./home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-conteudo">

        <h1>Produtos Tecnológicos</h1>

        <p>
          Aqui, você encontra os melhores produtos de tecnologia
          para o seu dia a dia.
        </p>

        <div className="home-botoes">

          <button onClick={() => navigate("/cadastro")}>
            Ir para Cadastro
          </button>

          <button onClick={() => navigate("/lista-itens")}>
            Ir para Lista
          </button>

        </div>
      </div>

    </div>
  );
}

export default Home;
