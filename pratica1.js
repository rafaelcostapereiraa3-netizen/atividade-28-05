const botao = document.getElementById("btnMensagem");

if (!botao) {
    


} else {
    botao.addEventListener('click', function () {
    alert("Olá! O pão de queijo quantinho acaba de sair do forno!");
    console.log("Botão de boas-vindas clicaddo.");

});
}



const botaocroissant = document.getElementById("Croissant")
if(!botaocroissant){

} else{
    botaocroissant.addEventListener("click", function(){
    alert("Croissant de chocolate com 20% de desconto hoje!");
    console.log("Botão de boas-vindas clicando.");
    });
};