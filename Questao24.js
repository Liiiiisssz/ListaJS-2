const sc = require('prompt-sync')();

let min = sc('Insira o numero mínimo: ');
let max = sc('Insira o número máximo: ');

min = parseFloat(min);
max = parseFloat(max);

function gerarNumeroAleatorio(min, max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(gerarNumeroAleatorio(min, max));