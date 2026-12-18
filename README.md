💻 Produtos Tecnológicos — Sistema de Cadastro

## Aplicação web desenvolvida com React e Vite para gerenciamento e cadastro de produtos tecnológicos. ##


📋 Sobre o Projeto

Este projeto consiste em uma aplicação Front-end com interface intuitiva, oferecendo navegação entre páginas, exibição de produtos, cadastro de itens e tratamento para rotas inexistentes. 

O desenvolvimento teve como foco praticar conceitos fundamentais de:

1. Desenvolvimento Front-end moderno;
2. Organização e reutilização de componentes;
3. Estilização e responsividade com CSS;
4. Gerenciamento de rotas no ecossistema React.


🚀 Tecnologias Utilizadas

1. React: Biblioteca JavaScript para construção de interfaces de usuário.

2. Vite: Ferramenta de build e servidor de desenvolvimento rápido.

3. JavaScript (ES6+): Linguagem de programação principal da aplicação.

4. HTML5: Estruturação semântica das páginas.

5. CSS3: Estilização e layout responsivo.

6. React Router DOM: Gerenciamento de navegação e rotas.

7. Git e GitHub: Controle de versão e hospedagem do código-fonte.


⚙️ Funcionalidades

.[X] Página inicial com apresentação dos produtos tecnológicos;

.[X] Navegação dinâmica entre páginas utilizando hooks do React Router;

.[X] Listagem e exibição de produtos com imagens;

.[X] Formulário para cadastro de novos itens;

.[X] Ações para cadastrar e excluir produtos;

.[X] Identificação da URL atual;

.[X] Arquitetura baseada em componentes reutilizáveis;

.[X] Página de erro 404 personalizada para rotas inexistentes.


📁 Estrutura de Pastas

# A organização dos arquivos do projeto está distribuída da seguinte maneira:

React projeto - Vite/
├── node_modules/
├── public/
├── src/
│   ├── Components/
│   ├── data/
│   ├── imagens/
│   ├── Pages/
│   │   └── NotFound.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js

## Descrição dos Diretórios e Arquivos ##

    Caminho                         Descrição

1. src/Components/ - Armazena os componentes reutilizáveis da aplicação.

2. src/data/ - Armazena os dados iniciais ou mocks utilizados no sistema.

3. src/imagens/ - Contém os arquivos de imagem dos produtos.

4. src/Pages/ - Contém as páginas da aplicação, incluindo a página de erro NotFound.jsx.

5. src/App.jsx - Arquivo principal de configuração e organização das rotas.

6. src/App.css - Estilos específicos dos componentes principais.

7. src/index.css - Estilos globais da aplicação.

8. src/main.jsx - Ponto de entrada (entry point) da aplicação React.

9. package.json - Lista as dependências e os scripts de execução do projeto.


🛠️ Como Instalar e Executar o Projeto

1. Pré-requisitos

# Antes de começar, certifique-se de ter instalado em sua máquina:

1. Node.js (inclui o gerenciador de pacotes npm). Consulte os requisitos oficiais do Vite para verificar a versão recomendada.
2. Git para clonar o repositório.
3. Visual Studio Code (editor recomendado).

## Baixar o projeto do GitHub ##

# No terminal, clone o repositório e acesse a pasta do projeto:

.git clone https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
cd NOME-DO-REPOSITORIO

⚠️ Importante: Substitua SEU-USUARIO/NOME-DO-REPOSITORIO pelo endereço real do seu repositório no GitHub.


# Abrir no Visual Studio Code #

# Dentro da pasta do projeto, execute:

.code .

(Opcionalmente, abra o VS Code manualmente e vá em File → Open Folder para selecionar a pasta).

# Instalar as dependências #

# Abra o terminal integrado do VS Code (Terminal → New Terminal) e execute:

.npm install

# Esse comando instalará todas as dependências listadas no package.json e criará automaticamente a pasta node_modules/.


# Executar em modo de desenvolvimento #

# Inicie o servidor local com o comando:

.npm run dev

# Quando o terminal exibir uma saída semelhante a:

1. VITE ready
2. Local: http://localhost:5173/
3. Abra o endereço http://localhost:5173/ no seu navegador de preferência (Google Chrome, Microsoft Edge, Mozilla Firefox, etc.).
4. Para encerrar o servidor, volte ao terminal e pressione CTRL + C.


🖥️ Páginas da Aplicação

1. Home: Página inicial com a apresentação do projeto Produtos Tecnológicos, imagem de destaque e links de navegação.

2. Lista de Itens: Página destinada à visualização e gerenciamento dos produtos cadastrados.

3. Cadastro de Itens: Formulário para inclusão de novos produtos no sistema.

4. Página Não Encontrada (404): Exibida automaticamente caso o usuário tente acessar uma URL inexistente.


🧭 Navegação entre Páginas

# O roteamento é controlado pelo React Router DOM, utilizando os seguintes recursos:

1. Routes e Route: Definição dos caminhos e componentes correspondentes a cada rota.

2. useNavigate: Navegação programática entre páginas.

3. useParams: Captura de parâmetros dinâmicos na URL.

4. useLocation: Consulta de informações sobre a localização e a URL atual.


📦 Build e Teste de Produção

# Gerar a versão de produção #

# Para compilar e otimizar os arquivos para hospedagem, execute:

1. npm run build

Os arquivos otimizados serão gerados dentro da pasta dist/.

2. Testar a versão de produção localmente

3. Para validar o build antes de publicá-lo, execute:

4. npm run preview

O Vite disponibilizará uma prévia local, geralmente acessível em http://localhost:4173/.