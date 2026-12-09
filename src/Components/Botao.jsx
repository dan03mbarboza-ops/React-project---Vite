// Componente reutilizável (ex: Botao.jsx)
function Botao({ texto, aoClicar, variante = "primario" }) {
  return (
    <button
      className={`btn btn-${variante}`}
      onClick={aoClicar}
    >
      {texto}
    </button>
  );
}

// Reutilizando o componente
function Button() {
  return (
    <>
      <Botao
        texto="Selecionar item"
        aoClicar={() => console.log("cadastrar")}
      />

      <Botao
        texto="Cancelar"
        variante="secundario"
        aoClicar={() => console.log("cancelar")}
      />
    </>
  );
}

export default Button;
