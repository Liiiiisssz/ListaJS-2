const sc = require('prompt-sync')();

let linhas = sc('Numero de linhas: ');
let colunas = sc('Numero de colunas: ');

function criarMatriz(linhas, colunas){
    const matriz = [];

    for(let i = 0; i < linhas; i++){
        const linha = [];
        for(let j = 0; j < colunas; j++){
            linha.push(Math.floor(Math.random() * 100));
        }
        matriz.push(linha);
    }
    return matriz;
}

let matriz = criarMatriz(linhas, colunas);

matriz.forEach(linha => {
    console.log(linha.join(" "));
})