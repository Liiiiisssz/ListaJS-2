const { findSourceMap } = require('module');
const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Primeiro número: ', function(numero1){
    rl.question('Segundo número: ', function(numero2){
        rl.question('Terceiro número: ', function(numero3){
            let numeros = [];

            numeros.push(numero1, numero2, numero3);
            numeros.sort((a, b) => b - a);
            console.log(numeros);
            rl.close();
        })
    })
})