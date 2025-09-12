const sc = require('prompt-sync')();

let tamanho = sc('Tamanho da senha aleatoria: ');

function gerarSenha(tamanho){
    const char = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let senha = '';

    for(let i = 0; i < tamanho; i++){
        let indice = Math.floor(Math.random() * char.length);
        senha += char[indice];
    }
    return senha;
}

console.log('Sua senha é:');
console.log(gerarSenha(tamanho));