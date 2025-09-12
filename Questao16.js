const sc = require('prompt-sync')();

let pessoa = {
    nome: sc('Nome: '),
    idade: sc('Idade: '),
    profissao: sc('Profissão: '),
    hobbies: []
}

let quantidade = sc('Quantidade de hobbies que deseja adicionar: ');
while(pessoa.hobbies.length < quantidade){
    let hobby = sc('Novo hobbie: ');
    pessoa.hobbies.push(hobby);
}

console.log(pessoa);