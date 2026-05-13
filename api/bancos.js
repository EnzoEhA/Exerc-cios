// importar o sistema de arquivos (File System) do Node.js (nativo)
const fs = require("fs")

process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0"

async function listarBancos() {

    try {
        const resposta = await fetch("https://brasilapi.com.br/api/banks/v1")

        if (!resposta.ok) {
            throw new Error("Deu erro ao consultar a API")
        }
        // resposta é sabor objeto
        // listaDeBancos é um objeto
        // .json() faz esta conversão
        const listaDeBancos = await resposta.json()

        // Chamar a função para criar o arquivo .md
        gerarMarkdown(listaDeBancos)

        // console.log("Lista de bancos no Brasil:")
        // listaDeBancos.forEach((objBanco) => {
        //     console.log(`Cod: ${objBanco.code} | Nome: ${objBanco.fullName}`)
        // })
    }catch(erro){
        console.error(erro.message)
    }
}


async function gerarMarkdown(listaDeBancos){
try{
      // cabeçalho do markdown
     let markdown = "# Lista de Bancos do Brasil\n\n"
                
    //  Tabela com os dados dos bancos
    markdown += "| Código | Nome |\n"
    markdown += "|---|---|\n"

    listaDeBancos.forEach((objBanco) => {
      markdown += `| ${objBanco.code || "-"} | ${objBanco.name} |\n`
    })

    // Gravar o arquivo em disco
    // fs.writeFile("bancos.md", markdown, "utf-8", (erro) =>{
    //     console.error("Erro ao gerar o arquivo")
    // })
    // console.log("Arquivo bancos.md gerado com sucesso!")
fs.writeFileSync("bancos.md", markdown, "utf-8")
console.log("Arquivos bancos.md gerado com sucesso!")

     }catch(erro){
      console.log(erro.message)
    }
}

listarBancos()      // chamar a função



