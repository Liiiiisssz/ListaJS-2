const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Insira o salário: ', function(salario){
    rl.question('Insira o valor da prestação: ', function(prestacao){
        salario = parseFloat(salario);
        prestacao = parseFloat(prestacao);

        let percent = salario * 0.2;
        prestacao > percent ? console.log('Empréstimo não pode ser concedido') : console.log('Empréstimo aprovado');
        rl.close();
    })
})