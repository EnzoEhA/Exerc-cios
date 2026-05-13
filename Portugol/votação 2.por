programa {
  funcao inicio() {
    real idade
    escreva ("Sua idade: ")
    leia (idade)

    se ( idade < 16) {
      escreva ("Não pode votar")
    }
    senao se (idade >= 16 e idade <18){
      escreva ("O voto é OPCIONAL")
    }
    senao se (idade >= 18 e idade < 70){
      escreva ("O voto é OBRIGATÓRIO")
    }
    senao {
      escreva ("o voto é OPCIONAL")
    }
  }
}
