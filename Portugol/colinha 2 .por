programa {
  funcao inicio() {
    real a
    escreva ("Sua idade: ")
    leia (a)

    se ( a >= 16) {
      escreva ("Está permitido para tirar título de eleitor")
    }
    senao
    {
      se (a < 16 )
      escreva ("Não está permitido para tirar título de eleitor")
    }
    
  }
}
