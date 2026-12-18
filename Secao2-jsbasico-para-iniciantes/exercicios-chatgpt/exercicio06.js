const  evetin = "Eventin"

let ingresso ={
  nome: "F1",
  preco: 196.99,
  categoria: "VIP",
  quantDisponivel: 100
}

const comprador = {
    nome: "",
    idade: ""
}

let setores =["pista", "camarote", "VIP", "Arquibancada", "Lounge"]

comprador.nome = prompt("Qual o seu nome: ")
comprador.idade = Number(parseInt(prompt("Qual a sua idade:")))

let setor = prompt("Qual o seu setor: ")
let quantIngresso = 
Number(parseInt(prompt("Qual a quantidade de ingressos: ")))

let valorCompra = ingresso.preco * quantIngresso
let desconto = valorCompra * 0.10
let descontoFinal = valorCompra - desconto

let quantFinalIngresso = ingresso.quantDisponivel - quantIngresso
let valorFinalIngresso = quantFinalIngresso * ingresso.preco

let resposta = confirm("Deseja confimar seu pedido ? ")
    if(resposta){
        console.log(`Obrigado você concluiu sua compra.`)
}else{
    console.log(`Você cancelou seu pedido.`)
}


console.log(`O nome do evento é: ${evetin}`)
console.log(`O nome do comprador é: ${comprador.nome}`)
console.log(`A idade do comprador é: ${comprador.idade}`)
console.log(`O setor que ele escolheu é: ${setor}`)
console.log(`A quantidade de ingressos que ele comprou foi de: ${quantIngresso}`)
console.log(`O valor da compra dele sem o desconto de 10% foi de: ${valorCompra}`)
console.log(`O desconto da sua compra foi de: ${desconto}`)
console.log(`O valor final da sua compra com desconto foi de: ${Math.round(descontoFinal)}`)
console.log(`A quantidade de ingressos que sobrou foi de: ${quantFinalIngresso}`)
console.log(`O valor final com a quantida de ingressos que sobrou  é de: ${Math.round(valorFinalIngresso)}`)
console.log(`A quantidade de setores que tem no nosso evento são: ${setores.length}`)
console.log(`O nosso setores são: ${setores.join("\n")}`)