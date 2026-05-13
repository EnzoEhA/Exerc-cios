// Aprovados e Reprovados
// Objetivo:
// Criar um algoritmo que receba um array de notas de alunos e os separe em
// dois grupos: aprovados (nota >= 7) e reprovados (nota < 7).
// Instruções:
// Declare um array com os nomes dos alunos e outro array com suas respectivas notas.
// Percorra os arrays com um laço for e verifique a nota de cada aluno.
// Separe os nomes em dois arrays distintos: um para aprovados e outro para reprovados.
// Exiba os dois grupos ao final, com os nomes e notas de cada aluno.
// Mostre também a quantidade de alunos em cada grupo.

const alunos = ["Ana", "João", "Maria", "Aisha", "Edwin", "Artur", "Luis",  "José"]
const notas  = [8.5, 4.0, 7.0, 9.2, 5.5, 6.8, 10.0, 3.9]

const aprovados = []           // criar um array vazio
const reprovados = []       

alunos.forEach((aluno, indice) =>{
    if (notas[indice] >= 7){
    aprovados.push(aluno)     // adiciona um item no final do array
    }else{
    reprovados.push(aluno)
    }
})

// Exibir resultados
console.log(`\n Alunos aprovados: ${aprovados.length}`)
aprovados.forEach((ap) => {
    console.log(`• ${ap}`)
})

console.log(`\n Alunos reprovados: ${aprovados.length}`)
reprovados.forEach((rp) => {
    console.log(`• ${rp}`)
})