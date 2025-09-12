const sc = require('prompt-sync')();

let expressao = sc('Insira a expressão: ');

function calculadora(conta){
    console.log(eval(conta));
}

calculadora(expressao);