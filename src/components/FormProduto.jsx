import { useState } from "react";

function FormProduto({ adicionarProduto }) {
  const [nome, setNome] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [preco, setPreco] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const novoProduto = {
      id: Date.now(),
      nome,
      quantidade,
      preco,
    };

    adicionarProduto(novoProduto);

    setNome("");
    setQuantidade("");
    setPreco("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Nome do produto"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <input
        type="number"
        placeholder="Quantidade"
        value={quantidade}
        onChange={(e) => setQuantidade(e.target.value)}
      />

      <input
        type="number"
        placeholder="Preço"
        value={preco}
        onChange={(e) => setPreco(e.target.value)}
      />

      <button type="submit">Adicionar</button>
    </form>
  );
}

export default FormProduto;