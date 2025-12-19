// //parametros/argumentos
// //retorno

// function exibiInfoEstudante(nome, nota){
//     return  `ò nome é ${nome} e a nota é ${nota}`;
// }

// console.log(exibiInfoEstudante('Gabriel', 10));
// console.log(exibiInfoEstudante('Amanda', 6));

// // declaração da função
// function somarDoisNumeros(numA, numB) {
//  return numA + numB;
// }

// // execução (ou chamada) da função
// somarDoisNumeros(2, 2);

// // atribuindo o retorno de uma função a uma variável
// const resultado = somarDoisNumeros(2, 2);
// console.log(resultado);



function juntarNome (nome, sobreNome){
if (nome !== null || undefined){
    return nome + sobreNome
}else{
    return 'Por favor Digite algum nome'
}
}
 const nomeJunto = juntarNome('Gabriel ', 'Gimenes')
 console.log(nomeJunto)
 const semNome = juntarNome( null ,'Gimenes')
 console.log(semNome)