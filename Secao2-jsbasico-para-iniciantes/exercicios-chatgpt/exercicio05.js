/* Criar uma constante com o nome do restaurante.
Criar um objeto prato com nome, preço, categoria e quantidade disponível.
Criar um array cardapio com pelo menos 5 pratos.
Usar prompt() para receber:
nome do cliente;
prato escolhido;
quantidade desejada.
Calcular o valor total da compra.
Aplicar 12% de desconto no valor total.
Diminuir a quantidade pedida do estoque.
Calcular o valor do estoque restante.
Usar confirm() para confirmar o pedido.
Se confirmado, mostrar no console.log() todas as informações do pedido.
Se cancelado, informar que o pedido foi cancelado.
Usar Math.round() para arredondar o valor final e o valor do estoque.
Usar .length para mostrar quantos pratos existem no cardápio.
Usar .join("\n") para mostrar os pratos do cardápio, um em cada linha. */

const nomeLoja = "sirvasse"

const prato = {
    nome: "",
    preco: 24.99,
    categoria: "Reifeição",
    quantidadeEstoque: 50
}
let nome = prompt("Qual o seu nome: ")

let produtos = ["Stroggnoff", "PF", "Lasanha", "Macarronada", "Feijão Tropeiro"]
alert(`Qual prato você deseja: ${produtos.join("\n")}`)

let pratoEscolhido = prompt("Qual prato você escolheu: ")
let quant = parseInt(prompt("Qual a quantidade: "))

let soma = quant * prato.preco
let desconto = soma * 0.12
let valorFinal = soma - desconto
let quantEstoque = prato.quantidadeEstoque - quant
let valorEstoque = prato.preco * quantEstoque

let resposta = confirm("Deseja confirmar o pedido?")
if (resposta == "Sim") {
    console.log("Você concluíu seu pedido, obrigado.")
} else {
    console.log("Você cancelou seu pedido.")
}

console.log(`O nome da loja é: ${nomeLoja}`)
console.log(`O nome do cliente é: ${nome}`)
console.log(`O prato escolhido foi: ${pratoEscolhido}`)
console.log(`A quantidade escolhida foi de: ${quant}`)
console.log(`O valor da sua compra foi de: ${soma.toFixed(2)}`)
console.log(`O desconto foi de: ${desconto.toFixed(2)}`)
console.log(`O valor de sua conta com o desconto aplicado foi de: ${Math.round(valorFinal)}`)
console.log(`A quantidade que ficou disponível no estoque foi: ${quantEstoque}`)
console.log(`A soma com  total de produtos restantes que ficou no estoque foi de:  ${Math.round(valorEstoque)}`)
console.log(`Pratos disponíveis: ${produtos.length}`)