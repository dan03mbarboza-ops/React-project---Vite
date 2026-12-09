import { useState, useEffect } from "react";

import mousePad from "../imagens/mousePad.png";
import monitor from "../imagens/monitor.png";
import processador from "../imagens/processador amd 9.png";
import tv from "../imagens/smart tv.png";


const produtosIniciais = [
  { id: 1, texto: "Mouse Pad Gamer", imagem: mousePad },
  { id: 2, texto: "Monitor AOC", imagem: monitor },
  { id: 3, texto: "Processador AMD 9 Ryzen 9000", imagem: processador },
  { id: 4, texto: "Smart TV Crystal UHD", imagem: tv }
];


function Card({ produto, aoCadastrar, aoExcluir }) {
  return (
    <div className="card">

      <img src={produto.imagem} alt={produto.texto} />

      <p>{produto.texto}</p>

      <button
        className="btn-cadastrar"
        title="Cadastrar produto"
        onClick={() => aoCadastrar(produto)}
      >
        Cadastrar
      </button>

      <button
        className="btn-excluir"
        title="Excluir produto"
        onClick={() => aoExcluir(produto)}
      >
        Excluir
      </button>

    </div>
  );
}

//*Mensagens ao clicar em Cadastrar e Excluir os produtos*//
function Lista() {

  const [itens, setItens] = useState([]);
  const [mensagem, setMensagem] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [busca, setBusca] = useState("");

  useEffect(() => {
    const temporizador = setTimeout(() => {
      setItens(produtosIniciais);
      setCarregando(false);
    }, 1000);

    return () => clearTimeout(temporizador);
  }, []);

  function cadastrar(produto) {
    setMensagem(`${produto.texto} cadastrado com sucesso!`);
  }

  function excluir(produto) {
    setItens(atual =>
      atual.filter(item => item.id !== produto.id)
    );

    setMensagem(`${produto.texto} excluído com sucesso!`);
  }

  const filtrados = itens.filter(item =>
    item.texto.toLowerCase().includes(busca.toLowerCase())
  );


//*Feedbacks visuais*//
  return (
    <div className="lista-container">

      <h2>Lista de Produtos</h2>

      <input
        type="text"
        placeholder="Pesquisar produto..."
        value={busca}
        onChange={e => setBusca(e.target.value)}
      />

      {mensagem && (
        <p className="mensagem-sucesso" role="status">
          {mensagem}
        </p>
      )}

      {carregando && (
        <p>Carregando produtos...</p>
      )}

      {!carregando && (
        <div className="lista-grid">

          {filtrados.length > 0 ? (
            filtrados.map(produto => (
              <Card
                key={produto.id}
                produto={produto}
                aoCadastrar={cadastrar}
                aoExcluir={excluir}
              />
            ))
          ) : (
            <p>Nenhum item encontrado.</p>
          )}

        </div>
      )}

    </div>
  );
}

export default Lista;
