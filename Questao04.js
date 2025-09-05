const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Insira um número: ', function(numero){
    numero > 20 ? console.log(numero / 2) : console.log('O número não é maior que 20.');
    rl.close();
})