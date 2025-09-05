const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Insira sua idade: ', function(idade){
    
    let resultado = idade < 16 ? "Não eleitor" : 
    (idade >= 16 && idade <= 18 || idade > 65 ? "Eleitor facultativo" : 
        "Eleitor obrigatório")
    console.log(resultado);
    rl.close();
})