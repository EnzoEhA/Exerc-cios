// Lista de Compras
// Objetivo:
// Criar um algoritmo que armazene uma lista de produtos em um array e exiba
// cada item numerado, além do total de produtos na lista.
// Instruções:
// Declare um array com pelo menos 5 produtos de uma lista de compras.
// Utilize um laço for para percorrer o array e exibir cada produto com seu número de posição (começando em 1).
// Ao final, exiba a quantidade total de itens na lista usando a propriedade length do array.

// CamelCase (variáveis e funções)
// PascalCase (Classes e Métodos em 00)
// kebab-case (arquivos, HTML, CSS)
// snake_case (Python, banco de dados) lista_produtos

const listaProdutos = ["Arroz", "Feijão", "Macarrão", "Azeite", "Sal","Farinha","Açucar"];

console.log(listaProdutos[2] );

// Para mostrar um item do array
// console.log(ListaProdutos[0])


// Para percorrer o array e mostrar todos os itens
// for (let item = 0; item < listaProdutos.length; item++){
//     console.log(`${item} - ${listaProdutos[item]}`);
// }

// Para percorrer uma array usando forEach
listaProdutos.forEach((produto, indice) => {
    console.log(`${indice} - ${produto}`);
});

console.log(`Total de itens na lista: ${listaProdutos.length}`)
