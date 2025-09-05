const sc = require('prompt-sync')();

let array1 = [];
let array2 = [];

let entrada = sc('Conteúdo do array 1: ');
array1.push(entrada);

entrada = sc('Conteúdo do array 2: ');
array2.push(entrada);

console.log('\nArray 1: \n' + array1);
console.log('\n\nArray 2: \n' + array2);

let array = array1.concat(array2);
console.log('\n\nArrays juntos: \n' + array);