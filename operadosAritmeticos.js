const notaPriBi = 8;
const notaSegBi = 6.3;
const notaTerBi = 7;
const notaQuartBi = 9.3;

let media = (notaPriBi + notaSegBi + notaTerBi + notaQuartBi) / 4 ;

if(media >= 7){
    media += media * 0.1;
}
console.log(`A media é  ${media.toFixed(2)}`);



let resultado;
resultado = 10 + 5 * 2 / 3 - 7 + 15 * 3 / 5 + 20 - 4 * 2;
console.log("O resultado da expressão é:", resultado);