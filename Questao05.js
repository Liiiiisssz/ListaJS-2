const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Insira um número: ', function(numero1){
    rl.question('Insira outro número: ', function(numero2){
        numero1 = parseFloat(numero1);
        numero2 = parseFloat(numero2);
        let soma = numero1 + numero2;
        if(soma > 10){
            console.log('Soma: ' + soma);
        }
        rl.close();
    })
})