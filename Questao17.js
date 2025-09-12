const sc = require('prompt-sync')();

let nomes = ['Elis', 'Gabrielli', 'Melissa', 'Ana'];
console.log(nomes);

nomes.push(sc('Novo nome: '));
console.log(nomes);

nomes.pop();
console.log('Último nome removido: ' + nomes);

nomes.unshift(sc('Novo nome: '));
console.log(nomes);

nomes.shift();
console.log('Primeiro nome removido: ' + nomes);