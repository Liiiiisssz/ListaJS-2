let frutas = ['Maçã', 'Banana', 'Laranja'];
console.log('Frutas: ' + frutas);

let segundo = frutas[1];
console.log('Segundo item: ' + segundo);

frutas.push('Morango');
console.log('Add morango: ' + frutas);

frutas.shift();
console.log('Remove primeiro: ' + frutas);

let numeros = [1, 2, 3];
numeros.push(6);
console.log('Numeros: ' + numeros);

numeros.pop();
console.log('Numeros atualizado: ' + numeros);

numeros.unshift(10);
console.log('Add primeiro: ' + numeros);

numeros.shift();
console.log('Remove primeiro: ' + numeros);

let frutas2 = ['Manga', 'Abacaxi', 'Melancia'];
let todasFrutas = frutas.concat(frutas2);
console.log('Todas frutas: ' + todasFrutas);

let duasfruta = todasFrutas.slice(0, 2);
console.log('Duas primeiras frutas: ' + duasfruta);

console.log('Banana: ' + todasFrutas.indexOf('Banana'));

let eme = todasFrutas.filter(function(fruta){
    return fruta.startsWith('M');
});
console.log('Frutas começam com m: ' + eme);

let dobro = numeros.map(function(numero){
    return numero * 2;
});
console.log('Dobro: ' + dobro);

todasFrutas.forEach(function(fruta){
    console.log(fruta);
})