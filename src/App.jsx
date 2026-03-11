import { useState , useEffect} from "react";
import FormProduto from "./components/FormProduto";
import ListaProdutos from "./components/ListaProduto";

function App() {
  const [produtos, setProdutos] = useState(() => {
  const dados = localStorage.getItem("produtos");
  return dados ? JSON.parse(dados) : [];
});
  
  useEffect(() => {
  localStorage.setItem("produtos", JSON.stringify(produtos));
}, [produtos]);

  function adicionarProduto(produto) {
    setProdutos([...produtos, produto]);
  }

  function deletarProduto(id) {
    setProdutos(produtos.filter((produto) => produto.id !== id));
  }

  function editarProduto(produtoAtualizado) {
  setProdutos(
    produtos.map((produto) =>
      produto.id === produtoAtualizado.id ? produtoAtualizado : produto
    )
  );
}
  return (
    <div style={{ padding: "20px" }}>
      <h1>Controle de Estoque - Bar da Agulha 🍻</h1>

      <FormProduto adicionarProduto={adicionarProduto} />

      <ListaProdutos
    produtos={produtos}
    deletarProduto={deletarProduto}
    editarProduto={editarProduto}
      />
    </div>
  );
}

export default App;