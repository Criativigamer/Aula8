//mudar o type do pakage.json de commomjs(mais antigo/menos funções assincronas) para module(mais compativel com funções assincronas)

import http from 'node:http'
import fs from 'node:fs/promises'
//é const pois se o valor mudar se perde a referencia do server
const server = http.createServer(async (request, response)=>{ //createServer faz uma função de callback
    //console.log(request)//imprime os itens e valores de request
    const {url, method} = request//salva o valor dos itens de request que tem o mesmo nome das variaveis
    if(url == '/' && method == 'GET'){//request de entrar no site
        const template = await fs.readFile('./index.html', 'utf-8')//para usar await e funções fs/promisses a função precisa ser async

        response.setHeader('Content-Type', 'text/html; charset=utf-8;')
        response.writeHead(200)
        //response.write('<h1>Titulo 1</h1>')
        response.end(template)//termina a response, pode ser usado como o write
    }
    
})

server.listen(3030)