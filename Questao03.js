const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Insira o tempo em horas: ', function(horas){
    rl.question('Insira a velocidade média: ', function(velocidade){
        let distancia = horas * velocidade;
        console.log('Distância: ' + distancia + 'km');
        rl.close();
    })
})