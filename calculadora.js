function somar(n1, n2){
    try{
        
        if (isNaN(n1)  || isNaN(n2)){
           throw new Error("informe valores numéricos")
        }

    const resultado = n1 + n2
    return resultado

            }catch(problema){
        console.error(problema.message)
        return null
 }
}

function subtração(n1, n2){
    try{
        
        if (isNaN(n1)  || isNaN(n2)){
           throw new Error("informe valores numéricos")
        }

    const resultado = n1 - n2
    return resultado

            }catch(problema){
        console.error(problema.message)
        return null
 }
}

function multiplicação(n1, n2){
    try{
        
        if (isNaN(n1)  || isNaN(n2)){
           throw new Error("informe valores numéricos")
        }
    const resultado = n1 * n2
    return resultado

        }catch(problema){
        console.error(problema.message)
       return null
    }
}

function divisão(n1, n2){
    try{
        
        if (isNaN(n1)  || isNaN(n2)){
           throw new Error("informe valores numéricos")
        }

        if (n2==0) {
            throw new Error("Divisão por 0 não é permitido")
        }
        const resultado = n1 / n2
        return resultado
        
    }catch(problema){
        console.error(problema.message)
       return null
    }

}

console.log(`Resultado da soma: ${subtração(15,35)}`)
console.log(`Resultado da subtração: ${somar(15,35)}`)
console.log(`Resultado da multiplicação: ${multiplicação(15,35)}`)
console.log(`Resultado da divisão: ${divisão(3,1)}`)
