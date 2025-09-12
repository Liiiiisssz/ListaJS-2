let idades = [12, 24, 23, 54, 2];

let maior18 = idades.every(function(numero){
    return numero >= 18;
});
console.log(maior18);