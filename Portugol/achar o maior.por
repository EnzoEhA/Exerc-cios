programa {
  funcao inicio() {
        real num1, num2 , num3 , resultado 
    escreva("Digite o primeiro numero: ")
    leia(num1)
    escreva("Digite o segundo numero: ")
    leia(num2)
    escreva("Digite o terceiro numer: ")
    leia(num3)
 
   resultado = maior(num1, num2, num3)
   escreva("O maior numero: ", resultado)
   }
   funcao real maior (real num1, real num2, real num3) {
     real maior

     maior = num1


    se (num2 > maior)
     maior = num2

     se (num3 > maior)
     maior = num3

      retorne maior
   }
}
