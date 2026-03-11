import { useState } from "react";

function ListaProdutos({ produtos, deletarProduto, editarProduto }) {
  const [editandoId, setEditandoId] = useState(null);
  const [novoNome, setNovoNome] = useState("");
  const [novaQuantidade, setNovaQuantidade] = useState("");
  const [novoPreco, setNovoPreco] = useState("");

  function iniciarEdicao(produto) {
    setEditandoId(produto.id);
    setNovoNome(produto.nome);
    setNovaQuantidade(produto.quantidade);
    setNovoPreco(produto.preco);
  }

  function salvarEdicao(id) {
    editarProduto({
      id,
      nome: novoNome,
      quantidade: novaQuantidade,
      preco: novoPreco
    });

    setEditandoId(null);
  }

  return (
    <div>
      <h2>Produtos em Estoque</h2>

      {produtos.map((produto) => (
        <div key={produto.id} style={{ marginBottom: "10px" }}>
          
          {editandoId === produto.id ? (
            <>
              <input
                value={novoNome}
                onChange={(e) => setNovoNome(e.target.value)}
              />

              <input
                value={novaQuantidade}
                onChange={(e) => setNovaQuantidade(e.target.value)}
              />

              <input
                value={novoPreco}
                onChange={(e) => setNovoPreco(e.target.value)}
              />

              <button onClick={() => salvarEdicao(produto.id)}>
                Salvar
              </button>
            </>
          ) : (
            <>
              {produto.nome} | Quantidade: {produto.quantidade} | R$ {produto.preco}

              <button onClick={() => iniciarEdicao(produto)}>
                Editar
              </button>

              <button onClick={() => deletarProduto(produto.id)}>
                Excluir
              </button>
            </>
          )}

        </div>
      ))}
    </div>
  );
}

export default ListaProdutos;