/*
Classificação de Idades
Objetivo:


Criar um algoritmo que receba um array de pessoas e suas idades,
separando-as em maiores de idade (>= 18) e menores de idade (< 18).
Calcular também a média das idades de cada grupo.

Instruções:

 - Declare um array com nomes de pessoas e outro com suas idades.
 - Percorra os arrays com um laço for ou forEach e verifique a idade de cada pessoa.
 - Separe em dois arrays distintos e calcule a soma das idades de cada grupo.
 - De cada grupo, exiba os nomes das pessoas, o total de pessoas e a média de idade.
*/

const pessoas = ["Lucas", "Mariana", "Pedro", "Júlia", "Rafael", "Sofia", "Thiago"]
const idades  = [17, 22, 15, 30, 19, 12, 25]
  
const maior = []
const menor = []
let somaMaior = 0
let somaMenor = 0

pessoas.forEach((nome, indice) =>{
    const idadeAtual = idades[indice]

    if (idadeAtual >= 18){
        maior.push(nome)
        somaMaior += idadeAtual
    }else{
        menor.push(nome)
        somaMenor += idadeAtual
    }
})

console.log("=== Maiores de idades ===")
maior.forEach((nome, indice) =>{
    console.log(nome)
})
const totalPessoas = maior.length
console.log(`Total de pessoas: ${totalPessoas}`)
console.log(`Média de idade: ${somaMaior / totalPessoas }`)

console.log("\n === Maiores de idades ===")
maior.forEach((nome, indice) =>{
    console.log(nome)
})
const quantidadePessoas = menor.length
console.log(`Total de pessoas: ${quantidadePessoas}`)
console.log(`Média de idade: ${(somaMenor / quantidadePessoas).toFixed(2)}`)











