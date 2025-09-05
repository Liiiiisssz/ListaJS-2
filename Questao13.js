const sc = require('prompt-sync')();

let capital = sc('Montante: ');
let taxa = sc('Taxa de juros: ');
let tempo = sc('Tempo de investimento: ');
capital = parseFloat(capital);
taxa = parseFloat(taxa);
tempo = parseFloat(tempo);

taxa /= 100;

let montante = capital * Math.pow(1 + taxa, tempo);
console.log('\nMontante: ' + montante.toFixed(2));