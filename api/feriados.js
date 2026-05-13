const fs = require("fs")

process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0"


async function ListarFeriados(){

    try{

    
    const resposta = await fetch("https://brasilapi.com.br/api/feriados/v1/2026")
    if (!resposta.ok){
        throw new Error("Deu erro ao consultar a API")
    }

    const ListaDeFeriados = await resposta.json()

    gerarMarkdown(ListaDeFeriados)
    // console.log("Lista de feriados de 2026:")
    // ListaDeFeriados.forEach((objferiado) => {
    //     console.log(`date: ${objferiado.date} \nname: ${objferiado.name} \ntype: ${objferiado.type} \nweekday: ${objferiado.weekday}\n`)
    // })
    }catch(erro){
     console.error(erro.message)
    }
}

async function gerarMarkdown(ListaDeFeriados){
    try{
        let markdown = " #Lista de feriados no Brasil\n\n"
        markdown += "| Data | Nome | Tipo | Dia Semana |\n"
        markdown += "|---|---|---|---|\n"

        ListaDeFeriados.forEach((objferiado) =>{
            markdown += `| ${objferiado.date} | ${objferiado.name} | ${objferiado.type} | ${objferiado.weekday} |\n`
        })
        fs.writeFileSync("ListarFeriados.md", markdown, "utf-8")
        console.log("Arquivos ListarFeriados.md gerado com sucesso!")

    }catch(erro){
        console.log(erro.message)
    }
}

ListarFeriados()