//Condições simples:

// se a condição for verdadeira, execute a tarefa, se não, não faça nada

// Variavel (Comparacao){
//Retorno
//}

// Se - if
// Se não - Else - Complementa o if

//Exemplo 1

let idade = 18;

if (idade >= 18) {
  console.log("Você pode tirar a carta de condução!");
} else {
  console.log("Você não pode tirar a carta de condução!");
}

//Exemplo 2

let livros = 2;

if (livros > 0) {
  console.log("Você tem livros emprestados");
} else {
  console.log("Você não está com livros emprestados");
}

//Condições compostas

// Else if - Senão se

//Exemplo 3

let temperatura = 30;

if (temperatura > 35) {
  console.log("Muito quente");
} else if (temperatura > 20) {
  console.log("Clima agradável");
} else if (temepratura < 15) {
  console.log("Muito frio");
} else {
  console.log("Estou congelando");
}

//-----Operadores de comparação: Servem para comparar valores dentro de uma condição.

// = recebe
// == valor é igual
// === valor e o tipo são iguais
// != valor é diferente
// !== valor e tipo são diferentes
// < menor que
// <= menor ou igual
// > maior
// >= maior ou igual

//-----Operadores lógicos: Servem para combinar condições ou inverter um valor lógico.

// &&  "E" (As duas condições precisam ser verdadeiras)
// || "OU"  (Basta uma ser verdadeira)
// ! "NÃO" (Inverte o valor. True vira False e False  vira True )

let entregaDesafios = true;
let participamDasAulas = true;

if (entregaDesafios & participamDasAulas) {
  console.log("Parabéns!!! Você acabou de receber um certificado so curso ");
} else {
  console.log("Infelizmente você não foi aprovado!!");
}
