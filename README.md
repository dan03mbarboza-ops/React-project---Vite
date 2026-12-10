# React + Vite

. Produtos Tecnológicos — Sistema de Cadastro


- Sobre o projeto


.Este projeto consiste em uma aplicação web desenvolvida com React e Vite, cujo objetivo é criar um pequeno sistema de gerenciamento e cadastro de produtos tecnológicos.

.A aplicação possui uma interface intuitiva, com navegação entre páginas, exibição de produtos, cadastro de itens e identificação de páginas inexistentes.

.O projeto foi desenvolvido com o objetivo de praticar conceitos fundamentais de desenvolvimento Front-end, organização de componentes, estilização CSS e navegação entre rotas.


- Tecnologias utilizadas


As principais tecnologias utilizadas no desenvolvimento foram:

.React: biblioteca JavaScript para construção de interfaces.
.Vite: ferramenta utilizada para criação e execução do projeto.
.JavaScript: linguagem de programação utilizada na aplicação.
.HTML5: estruturação das páginas.
.CSS3: estilização e responsividade.
.React Router DOM: gerenciamento da navegação entre páginas.
.Git e GitHub: controle de versão e armazenamento do projeto.


- Funcionalidades


O sistema apresenta as seguintes funcionalidades:

.Página inicial com apresentação dos produtos tecnológicos.
.Navegação entre as páginas do sistema.
.Página de lista de itens.
.Página de cadastro de itens.
.Exibição de produtos com imagens.
.Componentes reutilizáveis.
.Botões para cadastrar e excluir produtos.
.Identificação da URL atual.
.Navegação utilizando hooks do React Router.
.Página de erro 404 para endereços inexistentes.


- Estrutura de pastas

.A organização dos arquivos do projeto está distribuída da seguinte maneira:

React projeto - Vite/
│
├── node_modules/
│
├── public/
│
├── src/
│   │
│   ├── Components/
│   │
│   ├── data/
│   │
│   ├── imagens/
│   │
│   ├── Pages/
│   │   └── NotFound.jsx
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js


- Descrição das pastas:

.Components: armazena os componentes reutilizáveis da aplicação.

.data: armazena os dados utilizados no sistema.

.imagens: contém as imagens dos produtos.

.Pages: contém as páginas da aplicação, incluindo a página de erro 404.

.App.jsx: arquivo principal de organização das rotas.

.App.css: estilos específicos da aplicação.

.index.css: estilos gerais.

.main.jsx: ponto de entrada da aplicação.

.package.json: contém as dependências e os comandos de execução.



- Como instalar o projeto



.Para instalar e executar o projeto em outro computador, siga as instruções abaixo.

1. Pré-requisitos

Antes de começar, é necessário instalar:

.Node.js: ambiente necessário para executar ferramentas JavaScript.
.npm: gerenciador de pacotes instalado junto com o Node.js.
.Git: ferramenta para clonar o repositório.
.Visual Studio Code: editor recomendado para abrir e editar os arquivos.
.Recomenda-se utilizar uma versão compatível do Node.js. Para as versões atuais do Vite, consulte os requisitos oficiais.


2. Baixar o projeto do GitHub

Acesse o repositório do projeto no GitHub.

No terminal do computador, execute:

.git clone https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git

- Importante: substitua o endereço acima pelo link verdadeiro do repositório.

Depois, entre na pasta do projeto:

.cd NOME-DO-REPOSITORIO


3. Abrir o projeto no Visual Studio Code

Dentro da pasta do projeto, execute:

.code .

Outra opção é abrir o Visual Studio Code manualmente e selecionar:

File → Open Folder → selecionar a pasta do projeto.


4. Instalar as dependências

Abra o terminal integrado do VS Code:

Terminal → New Terminal

Digite o seguinte comando:

.npm install

Esse comando instala automaticamente as dependências declaradas no arquivo package.json.

Não é necessário baixar manualmente a pasta node_modules, pois ela será criada durante a instalação.


- Como executar o projeto

Depois de instalar as dependências, execute:

.npm run dev


O Vite iniciará o servidor de desenvolvimento.

Quando aparecer uma mensagem semelhante a esta no terminal:

.VITE ready
.Local: http://localhost:5173/


Copie o endereço apresentado e abra no navegador de sua preferência.

Endereço de acesso:

http://localhost:5173/


O projeto poderá ser acessado pelo Google Chrome, Microsoft Edge, Mozilla Firefox ou outro navegador compatível.

Para encerrar a execução do servidor, volte ao terminal e pressione:

.CTRL + C


- Páginas da aplicação

.O sistema apresenta três páginas principais:


1. Home

.Página inicial do sistema, com apresentação do projeto Produtos Tecnológicos, imagem de fundo e opções de navegação.

2. Lista de Itens

.Página destinada à visualização dos produtos cadastrados no sistema.

3. Cadastro de Itens

Página destinada ao cadastro de novos produtos tecnológicos.

4. Página não encontrada (404)

Caso o usuário tente acessar uma URL inexistente, o sistema apresenta uma página de erro informando que o endereço solicitado não foi encontrado.


- Navegação entre páginas

.A aplicação utiliza a biblioteca React Router DOM para controlar a navegação.


Entre os recursos utilizados estão:

.useNavigate: permite realizar navegações entre páginas.
.useParams: permite capturar parâmetros presentes na URL.
.useLocation: permite consultar informações sobre a localização e a URL atual.
.Routes e Route: permitem definir os caminhos das páginas.


- Como gerar a versão de produção (Build)

.Além de executar o projeto no modo de desenvolvimento, também é possível gerar uma versão otimizada para publicação.


No terminal, execute:

.npm run build


Esse comando cria uma pasta chamada:

.dist/


.A pasta dist contém os arquivos otimizados que serão utilizados para disponibilizar o projeto em um servidor de hospedagem.


- Como testar a versão Build

.Depois de gerar a versão de produção, execute:

.npm run preview


.O Vite disponibilizará uma versão local da aplicação para testes.

.O terminal apresentará um endereço semelhante a:

.http://localhost:4173/


Copie o endereço e abra no navegador.

.Essa opção permite verificar se a versão de produção está funcionando corretamente antes de publicá-la.





