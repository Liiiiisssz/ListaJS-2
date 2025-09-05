const sc = require('prompt-sync')();

let pessoa = {
    nome: sc('Nome: '),
    idade: parseInt(sc('Idade: ')),
    profissao: sc('Profissão: ')
};

console.log(pessoa);