// Importando um Módulo 'fs' (File System)
const fs = require('fs');
//Informação de início de script
console.log("Iniciando nosso script ...");

//2 Definir o conteudo da Mensagem
const dia = new Date()
const usuario = "Giovany Piveta da Silva"
const mensagem = "Log do dia : " + dia.getDate() + "/" + (dia.getMonth() + 1) + "\nO usuário acessou o sistema :\n" + usuario + " " + dia.getDate() + "/" + (dia.getMonth()+1) + " " + dia.getHours() + " : "+ dia.getMinutes();

//3 Escrever o arquivo de forma síncrona
fs.writeFileSync("arquivo07.txt",mensagem)

try {
    fs.writeFileSync("arquivo07.txt",mensagem)
    console.log("Arquivo criado com sucesso.")
} catch (erro) {
    console.error("Desculpe-me, ocorreu um erro ao escrever o arquivo: ",erro)
}
console.log("Finalizando nosso script ...");