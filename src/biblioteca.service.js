
const bibliotecaModel = require("./biblioteca.model");

function criarLivro(nome, autor, anoPublicacao, categoria) {
  // Quando NOME não estiver preenchido, ele entra no if
  if (!nome) {
    // ja fizemos
    return "Erro: Nome é obrigatório!";
  }

  // Quando AUTOR não estiver preenchido, ele entra no if
  if (!autor) {
    // ja fizemos
    return "Erro: Autor é obrigatório!";
  }

  // Quando ANO PUBLICAÇÃO não estiver preenchido, ele entra no if
  if (!anoPublicacao) {
    // ja fizemos
    return "Erro: Ano de publicação é obrigatório!";
  }

  const novoLivro = bibliotecaModel.criarLivro(nome, autor, anoPublicacao, categoria)

  return novoLivro;
}

function listarLivros() {
  return bibliotecaModel.buscarTodosOsLivros();
}


function buscarLivroPorNome(titulo) {
  if (!titulo) {
    // ja fizemos
    return "Erro: Título é obrigatório para busca";
  }

    // ja fizemos
  return bibliotecaModel.buscarLivroPorNome(titulo);
}

function buscarLivroPorCategoria(categoria) {
  if (!categoria) {
    // ja fizemos
    return "Erro: Categoria é obrigatória para busca";
  }

    // ja fizemos
  return bibliotecaModel.buscarLivroPorCategoria(categoria);
}

module.exports = {
  criarLivro,
  listarLivros,
  buscarLivroPorNome,
  buscarLivroPorCategoria
}
 