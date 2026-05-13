// Cálculo de pedido com cupom de desconto
// Objetivo:
// Desenvolver uma função que calcule o valor final de um pedido
// aplicando um cupom de desconto percentual e exiba um resumo formatado.
// Instruções:
//   • Crie uma função chamada "calcularPedido" que receba três parâmetros:
//     valorPedido, percentualCupom e valorFrete.
//   • Valide se o percentual do cupom está entre 0 e 100.
//   • Caso seja inválido, exiba uma mensagem de erro e encerre a função.
//   • Calcule o valor do desconto multiplicando o valor do pedido
//     pelo percentual dividido por 100.
//   • Calcule o valor final subtraindo o desconto do valor do pedido.
//   • Retorne um objeto contendo as propriedades "valorFinal" e "desconto".
//   • Utilize desestruturação para capturar os valores retornados.
//   • Exiba no console o resumo do pedido com valor original,
//     desconto aplicado e valor final.
// Restrições:
//   • O percentual de desconto deve estar entre 0 e 100 (inclusive).
//   • Se o percentual for inválido, exibir: "Erro: o percentual do cupom deve estar entre 0 e 100."
//   • Todos os valores monetários devem ser exibidos com duas casas decimais.
//   • Utilize template strings para formatar as mensagens de saída.
//   • O resumo deve seguir exatamente o formato:
//       === Resumo do Pedido ===
//       Valor original:  R$ 450.89
//       Cupom (15%):    - R$ 67.63
//       Valor final:     R$ 383.26

const valorPedido = 450.89
const percentualCupom = 15
const frete = 10

function calcularPedido(valorPedido, percentualCupom){
    if (percentualCupom < 0 || percentualCupom > 100){
        console.log("Erro> o percentual deve estar entre 0 a 100")
        return
    }
    
    const valorDesconto = valorPedido * percentualCupom / 100
    const valorFinal = valorPedido - valorDesconto + frete

    return {
     desconto: valorDesconto,
     valorPago: valorFinal
    }
}

const { desconto, valorPago } = calcularPedido(valorPedido, percentualCupom)
console.log(typeof desconto)
console.log(" === Resumo do Pedido === ")
console.log(`Valor original: R$ ${valorPedido.toFixed(2)}`)
console.log(`Cupom (15%)   :-R$ ${desconto.toFixed(2)}`)
console.log(`Frete         : R$ ${frete.toFixed(2)}`)
console.log(`Valor final   : R$ ${valorPago.toFixed(2)}`)
console.log("=========================")