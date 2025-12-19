const  notaFinal = 6;
const  faltas = 5;
const advertecias = 0;

if(notaFinal < 7 && faltas > 4 ){
    console.log("Foi reprovado")
}else {
    console.log('Nao foi reprovado')
}

if(faltas >=2 && !advertecias){
    console.log("recebeu bonus")
}else {
    console.log('Nao tem bonus')
}