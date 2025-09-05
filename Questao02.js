const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Insira um valor: ', function(valor){
    valor = parseFloat(valor);
    valor += valor * 0.15;
    console.log(valor);
    rl.close();
})