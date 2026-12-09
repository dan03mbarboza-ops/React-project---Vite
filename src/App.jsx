import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";

import CadastroItens from "./Pages/Cadastroitens";
import Header from "./Components/Header";
import Navegacão from "./Components/Navegação";

import Pag1 from "./Pages/home";
import Pag2 from "./Pages/Lista_itens";
import Pag3 from "./Pages/Cadastroitens";
import DetalhesItem from "./Pages/DetalhesItem";
import NotFound from "./Pages/NotFound";

import "./App.css";
import "./index.css";

function App() {
  return (

    <BrowserRouter>
      <div className="app">

        {/* Cabeçalho */}
        <Header />

        {/* Menu de navegação */}
        <Navegacão />

        {/* Conteúdo das páginas */}
         <main className="conteudo">

        {/*Rotas da página*/}
          <Routes>

            <Route path="/" element={<Navigate to="/home" />} />
            <Route path="/home" element={<Pag1 />} />
            <Route path="/cadastro" element={<CadastroItens />} />
            <Route path="/lista-itens" element={<Pag2 />} />
            <Route path="/cadastro-itens" element={<Pag3 />} />
            <Route path="/item/:id" element={<DetalhesItem />} />
            <Route path="/404" element={<NotFound />} />
            <Route path="*" element={<NotFound />} />

          </Routes>

        </main>
      </div>

    </BrowserRouter>

  );
}
export default App;