const sc = require('prompt-sync')();

let string = sc('String para analise: ');
let char = sc('Caractere para contagem : ');
let contador = 0;

for(let i = 0; i < string.length; i++){
    if(string[i] === char){
        contador++;
    }
}
console.log('\nA letra "' + char + '" aparece ' + contador +
    ' vezes na palavra ' + string);