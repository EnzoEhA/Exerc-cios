// Cálculo de desconto
// Objetivo:
// Desenvolver um programa que calcule o valor final de um produto após a aplicação de um desconto percentual.
// Instruções:
//   ⇾ informe o valor original do produto.
//   ⇾ informe o percentual de desconto a ser aplicado.
//   ⇾ Calcule o valor do desconto e subtraia do valor original.
//   ⇾ Exiba o valor final com o desconto aplicado.
// Restrições:
//   ⇾ O percentual de desconto deve estar entre 0 e 100.
// O valor final deve ser exibido com duas casas decimais


// criar uma função para calcular o desconto
function calcularDesconto(valorOriginal, percentual){

   if (percentual < 0 || percentual > 100){
    console.log("Erro> o percentual deve estar entre 0 a 100")
     return
   }
   const valorDesconto = valorOriginal * percentual / 100
   const valorFinal = valorOriginal - valorDesconto

   return {
   desconto: valorDesconto, 
   valorPago: valorFinal 
}
}

const valorOriginal = 155.67
const percentual = 5

// chamar a função criada
const { desconto, valorPago } = calcularDesconto(valorOriginal, percentual)
console.log(typeof desconto)
console.log(`O valor a ser pago com desconto é; ${desconto.toFixed(2)}`)
console.log(`O valor do desconto é ; ${valorPago.toFixed(2)}`)



/*
╔



*/