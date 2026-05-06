let titulo = document.getElementById('titulo');
let botao = document.getElementById('meubotao');
let conteudo = document.getElementById('conteudo');

//identificar texto do titulo
titulo.textContent = "titulo modificado";

//adicionar um evento ao botão
botao.addEventListener("click", function(){
    conteudo.textContent = "O botão foi clicado!";
});
    conteudo.classList.add('conteudoClasse');
    titulo.classList.add('tituloClasse');
