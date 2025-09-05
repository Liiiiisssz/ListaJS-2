const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Valor do produto: ', function(valor){
    valor = parseFloat(valor);
    valor < 20 ? valor += valor * 0.45 : valor += valor * 0.3;
    console.log(valor);
    rl.close();
})