const sc = require('prompt-sync')();

let numeros = [1, 2, 3, 4];
console.log('Numeros: ' + numeros);

let StringNumeros = numeros.join(", ");
console.log('Numeros string: ' + StringNumeros);

numeros.reverse();
console.log('Numeros reverse: ' + numeros);

let novoNumeros = numeros.slice(0, 2);
console.log('Dois primeiros: ' + novoNumeros);

let nomes = ['Elis', 'Gabrielli', 'Melissa', 'Ana'];
nomes.sort();
console.log('Nomes alfabetica: ' + nomes);

let pares = numeros.filter(function(numero){
    return numero % 2 == 0;
});
console.log('Pares: ' + pares);

let quadrados = numeros.map(function(numero){
    return numero * numero;
})
console.log('Quadrados: ' + quadrados);

let soma = numeros.reduce(function(total, numero){
    return total + numero;
}, 0);
console.log('Soma: ' + soma);

nomes.forEach(function(nome){
    console.log('For each: ' + nome);
});