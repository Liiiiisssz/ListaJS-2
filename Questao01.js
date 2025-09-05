const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin, 
    output: process.stdout
});

rl.question('Insira um número: ', function(numero){
    numero -= 1;
    console.log(numero);
    numero += 2;
    console.log(numero);
    rl.close();
})