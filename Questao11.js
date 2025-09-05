const sc = require('prompt-sync')();

let tamanho = sc('Quantidade de números no array: ');
tamanho = parseInt(tamanho);
let numeros = [];

while(numeros.length < tamanho){
    let numero = sc('Número para inserir: ');
    numeros.push(numero);
}
numeros.sort((a, b) => a - b);
console.log(numeros);