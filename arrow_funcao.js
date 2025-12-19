const estudanteReprovou =  (notaFinal, falta) => {
    if (notaFinal < 7 && falta > 4 ){
        return true;
    }else{
        return false;
    }
}

const exibiNome = (nome) => nome;
console.log(exibiNome('Gabriel'));

console.log(estudanteReprovou(6, 5));
console.log(estudanteReprovou(10, 2));