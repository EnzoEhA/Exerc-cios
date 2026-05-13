programa {
  funcao inicio() {
    inteiro numero, resto

     escreva ("digite um número: ")
      leia (numero)

      resto = numero % 2

      se (resto == 0) 
      {
      escreva ("pár")
      }
      senao
      {
      escreva ("ímpar")
      }
  }
}