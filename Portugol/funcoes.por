programa {
  funcao inicio() {
    real num1, num2 , resultado
    escreva("Digite o primeiro numero: ")
    leia(num1)
    escreva("Digite o segundo numero: ")
    leia(num2)
 
    resultado = somar(num1,num2)
    escreva("O resultado da soma foi: " ,resultado)
  }
  funcao real somar(real numero1, real numero2){
    real resultado
 
    resultado = numero1 + numero2
    retorne resultado
 
 
   
  }
 
}
 
 