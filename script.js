
//  DESAFIO 7  //
// Nome do estabelecimento
console.log("Dev Café - Coffee & Code");

// Mensagem de boas-vindas
console.log("Seja bem-vindo ao Dev Café! ☕💻");

// Horário de funcionamento
console.log("Funcionamos de segunda a sábado, das 8h às 18h.");


//  DESAFIO 8  //
// Preços dos produtos
let precoEspresso = 6.00;
let precoCappuccino = 12.00;

// Quantidades solicitadas
let quantidadeEspresso = 2;
let quantidadeCappuccino = 3;

// Calculando os subtotais
let subtotalEspresso = precoEspresso * quantidadeEspresso;
let subtotalCappuccino = precoCappuccino * quantidadeCappuccino;

// Calculando o total do pedido
let totalPedido = subtotalEspresso + subtotalCappuccino;

// Exibindo o resultado no console
console.log(`
PEDIDO - DEV CAFÉ

Espresso:
${quantidadeEspresso} unidades x R$ ${precoEspresso.toFixed(2)}
Subtotal: R$ ${subtotalEspresso.toFixed(2)}

Cappuccino:
${quantidadeCappuccino} unidades x R$ ${precoCappuccino.toFixed(2)}
Subtotal: R$ ${subtotalCappuccino.toFixed(2)}

Total do pedido: R$ ${totalPedido.toFixed(2)}
`);

//   DESAFIO 9  //
// Selecionando o botão pelo ID
const botaoBoasVindas = document.querySelector("#botao");

// Adicionando um evento de clique
botaoBoasVindas.addEventListener("click", function() {

    alert("Seja bem-vindo ao Dev Café! Aproveite nossos cafés e tenha uma ótima experiência!");

});

//   DESAFIO 10   //
// Selecionando os elementos
const botaoRevelar = document.querySelector("#botao-revelar");
const mensagemPromocao = document.querySelector("#mensagem-promocao");
 
// Guardando a mensagem original
const mensagemOriginal = mensagemPromocao.textContent;
 
// Evento de clique
botaoRevelar.addEventListener("click", function() {
 
    if (mensagemPromocao.textContent !== mensagemOriginal) {
 
        mensagemPromocao.textContent = mensagemOriginal;
        botaoRevelar.textContent = "Revelar promoção";
 
    } else {
 
        mensagemPromocao.textContent =
            "Promoção especial! Na compra de 2 cafés, ganhe 1 pão de queijo grátis!";
 
        botaoRevelar.textContent = "Ocultar promoção";
    }
 
});

//  DESAFIO 10  //
// Selecionando todos os botões de detalhes
const botoesDetalhes = document.querySelectorAll(".botao-detalhes");

// Percorrendo os botões (tipo for do python)
botoesDetalhes.forEach(function(botao) {

    // Adicionando evento de clique
    botao.addEventListener("click", function() {

        // Selecionando os detalhes do produto
        const detalhes = botao.nextElementSibling;

        // Alternando a classe oculto
        detalhes.classList.toggle("oculto");

        // Verificando se os detalhes estão ocultos
        if (detalhes.classList.contains("oculto")) {

            botao.textContent = "Ver detalhes";

        } else {

            botao.textContent = "Ocultar detalhes";

        }

    });

});

