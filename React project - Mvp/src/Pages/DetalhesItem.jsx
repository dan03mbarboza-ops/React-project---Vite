import { useParams } from "react-router-dom";

function DetalhesItem() {

  const { id } = useParams();

  return (
    <div>
      <h1>Detalhes do Item</h1>

      <p>ID do item: {id}</p>
    </div>
  );
}

export default DetalhesItem;
