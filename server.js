//mudar o type do pakage.json de commomjs(mais antigo/menos funções assincronas) para module(mais compativel com funções assincronas)

import http from 'node:http'
import fs from 'node:fs/promises'
//é const pois se o valor mudar se perde a referencia do server
const server = http.createServer(async (request, response)=>{ //createServer faz uma função de callback
    //console.log(request)//imprime os itens e valores de request
    const {url, method} = request//salva o valor dos itens de request que tem o mesmo nome das variaveis
    if(url == '/' && method == 'GET'){//request de entrar no site
        const template = await fs.readFile('./index.html', 'utf-8')//para usar await e funções fs/promisses a função precisa ser async
        
        const dadosBanco = await fs.readFile('./inventario.json', 'utf-8')
        const inventario = JSON.parse(dadosBanco)//transforma texto em objeto

        console.log("Dados carregados:", inventario)

        const linhasTabela = inventario.map(item => `
            <tr>
                <td>${item.id}</td>
                <td>${item.nome}</td>
                <td>${item.categoria}</td>
                <td>${item.qtd}</td>
            </tr>
            `).join('')//map cria uma linha(string) para cada objeto no inventario

        const paginaFinal = template.replace("{{TABELA}}", linhasTabela)//substitue a linha com {{TABELA}} pela string linhaTeste

        response.setHeader('Content-Type', 'text/html; charset=utf-8;')  //pensar no response como se ele fosse uma carta
        response.writeHead(200)
        //response.write('<h1>Titulo 1</h1>')
        response.end(paginaFinal)//termina a response, pode ser usado como o write
    }
    
})

server.listen(3030)