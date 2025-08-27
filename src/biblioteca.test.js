const bibliotecaService = require("./biblioteca.service");

// mensagem de erra da funcao CRIAR
test("testando mensagem de erro do criarLivro - nome", () => {
  const resultado = bibliotecaService.criarLivro("","autor",2020,"cat");
  expect(resultado).toBe("Erro: Nome é obrigatório!");
})
test("testando mensagem de erro do criarLivro - autor", () => {
  const resultado = bibliotecaService.criarLivro("nome","",2020,"cat");
  expect(resultado).toBe("Erro: Autor é obrigatório!");
})
test("testando mensagem de erro do criarLivro - ano publicacao", () => {
  const resultado = bibliotecaService.criarLivro("nome","autor","","cat");
  expect(resultado).toBe("Erro: Ano de publicação é obrigatório!");
})


// mensagem de erro das funcoes BUSCAR
test ("testando mensagem de erro do buscarLivro por nome", () => {
  const resultado = bibliotecaService.buscarLivroPorNome("");
  expect(resultado).toBe("Erro: Título é obrigatório para busca");
})
test ("testando mensagem de erro do buscarLivro por categoria", () => {
  const resultado = bibliotecaService.buscarLivroPorCategoria("");
  expect(resultado).toBe("Erro: Categoria é obrigatória para busca");
})


// funcionamento das funcoes CRIAR e BUSCAR
test ("testando se esta efetivamente busncando", () => {
  // testa funcao criar
  bibliotecaService.criarLivro("nome","autor",2020,"genero")
  // busca por nome
  const resultadoNome = bibliotecaService.buscarLivroPorNome("nome");
  expect(resultadoNome.nome).toBe("nome");
  // busca pro categoria
  const resultadoCategoria = bibliotecaService.buscarLivroPorCategoria("genero");
  expect(resultadoCategoria.categoria).toBe("genero");
})