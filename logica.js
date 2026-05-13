console.log("Hello World")
console.log("Olá Mundo")
console.log("Teste")

// isto é um comentário de uma linha

/*
isto é um 
comentário de
bloco
*/

// console.log("Hello World")

// Variáveis em javascript
const nome = "Luis"              // Não pode mudar o valor
let cidade = "Limeira"           // Pode mudar o valor
var endereco = "Rua Tal"

cidade = "Campinas"
// nome = "Aisha"
const idade = 25
let situacao = true
let resultado = null
let salario = 1545.90

// verificar o tipo de uma variável
console.log(typeof nome)
console.log(typeof cidade)
console.log(typeof idade)
console.log(typeof situacao)
console.log(typeof resultado)
console.log(typeof salario)
console.log(typeof cargo)


// 


function parImpar(numero) {

    const restoDaDivisao = numero % 2
    if (restoDaDivisao == 0) {
        return ("O número informado é pár")
    } else {
        return ("O número informado é ímpar")

    }
}
console.log(parImpar(37))

function parImparTernario(numero) {

    const restoDaDivisao = numero % 2
    let retorno = ""

    // Operdaor ternário. Forma alternativa e simplificada de fazer um IF
    restoDaDivisao == 0
        ? retorno = "O número informado é pár"
        : retorno = "O número informado é ímpar"

    return retorno
}

console.log(parImparTernario(38))


function listaDeFrutas() {

}

function tabuada() {
    for (let a = 1; a <= 10; a++) {

        console.log(`\nTabuada do ${a}`)

        for (let b = 1; b <= 10; b++) {
            let resultado = a * b
            //   console.log(a + " x " + b + " = " + resultado)      //concatenação
            // interpolação com template string
            console.log(`${a} x ${b} = ${resultado}`)
        }
    }
}
tabuada()

