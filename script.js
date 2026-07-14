// Atividade 01 ⬇⬇⬇
/*
let numeroTexto = prompt("Insira um numero:");
let numero = Number(numeroTexto * numeroTexto);
alert(numero);
*/

// Atividade 02 ⬇⬇⬇
/*
let numeroTexto = prompt("Insira um Numero:");
let numero = Number(numeroTexto * numeroTexto * numeroTexto);
alert(numero);
*/

// Atividade 03 ⬇⬇⬇
/*
let nome = prompt("Insira seu Nome:");
let senha = prompt("Insira sua Senha:");
alert(`Você acessou sua conta ${nome}`);
*/

// Atividade 04 ⬇⬇⬇
/*
let nome = prompt("Qual é o seu nome:");
let salario = prompt("Qual é o seu Salário");
let numero = Number(salario);
alert(`${nome}, Parabens seu aumento Salario é R$${numero +(salario * numero/100)}`);
*/

// Forma correta ⬇⬇⬇
/*
let nome = prompt("Digite seu nome:");
let salario = Number(prompt("Digite o valor do salario:"));
let aumento = Number(prompt("Digite a porcentagem de aumento:(APENAS NUMEROS)"));
let bonus = (salario * aumento) / 100;
let salarioTotal = salario + bonus;
alert(`Olá, ${nome}\n Seu novo salario serà R$${salarioTotal}`);
*/

//Atividade 9 ⬇⬇⬇

/*
let nome = prompt("Digite o Nome do Contribuinte:");
let salario = Number(prompt("Digite o Valor do Salário:"));
let descontoValetransporte = 0.07;
let desconto = (salario * descontoValetransporte);
let planoDeSaude = 0.03;
let descontoDeSaude = (salario * planoDeSaude);
let salarioTotal = salario - desconto - descontoDeSaude;
alert(`Olá, ${nome}\n Seu salário total retirando os descontos de transporte e saúde será R$${salarioTotal}`);
*/

//.trim() - serve para eliminar os espaços no code
//.replace() - funciona para alterar o pontos (".") por virgula (",")
//https://www.w3schools.com - ESSE SITE É UM GUIA DE TODOS AS LINGUAGENS DE PROGRAMAÇÃO, SE NÃO TIVER TODAS TEM QUASE TODAS.
//if funcionciona como verdadeiro e else funciona como falso que dá condição para o codigo ser RODADO.
//switch case funciona como determinadas opções onde não nescessariamente seria como verdadeiro ou falso, e sim um mapeamento de questões.
//else if funciona como uma segunda opção das operações de code, na base de caso a primeira opção falhar ele redirecionará para a proxima opção.


// Atividade 7 ⬇⬇⬇
/*
let produto = Number(prompt("Digite o Valor do Produto: "));
let descontoProduto = 0.07;
let desconto = (produto * descontoProduto);
let descontoTotal = produto - desconto;
alert(`Olá, o seu desconto será ${descontoTotal}`);
*/

// EXPLICAÇÃO PROFESSOR ⬇⬇⬇

/*
let num1 = prompt("Digite um Numero:");
let num2 = prompt("Digite um Numero:");

if (num1 > num2){
    alert(num1);   
} else{
    alert(num2);
};
*/

/*
let num = prompt("Digite um Numero");

if (num % 2 == 0){
 alert("par");
}else{
    alert("impar");
};
*/

/*
//ATIVADADE 13 ⬇⬇⬇
let num1 = Number(prompt("Digite sua nota do 1° Bimestre: "));
let num2 = Number(prompt("Digite sua nota do 2° Bimestre: "));
let num3 = Number(prompt("Digite sua nota do 3° Bimestre: "));
let num4 = Number(prompt("Digite sua nota do 4° Bimestre: "));

let media = (num1 + num2 + num3 + num4) /4;
if (media >= 6){
    alert("Aprovado");
}else{
    alert("Reprovado");
};
*/

// ESTUDAR "TO.FIXED()" ".TRIM()" E ".REPLACE()" E "REGEX"
//DAR UMA ATENÇÃO MAIOR NESSAS TRÊS QUESTÕES.



/*
let num1 = Number(prompt("Digite um Numero: "));
let num2 = Number(prompt("Digite outro Numero: "));
let opr = prompt("Escolha a operação (+ , - , * , /)");
let resultado;

  switch(opr){
    case "+":
        resultado = num1 + num2;
        break;
    case "-":
        resultado = num1 - num2;
        break; 
    case "*":
        resultado = num1 * num2;
        break;
    case "/":
        if (num2 == 0){
            resultado = "Erro de divisão por zero";
        } else {
        resultado = num1 / num2
        }
        break;
       default:
        resultado = "Operação Inválida";             
  }
  alert(`Seu resultado é ${resultado}`);
*/
  // ⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇⬇//

  // switch/case : funciona como uma substituição mais clara e objetiva de if/else, o que leva a substituir pela sua facilidade de copilação e funcionamento mais direto.
  // isso quando o objetivo é comparar a igualdade dos dois, por exemplo: num1 * num2 - não existe um falso ou verdadeiro nessa linha, é mais uma atribuição de fatores.

/*
let num1 = Number(prompt("Insira o Primeiro Numero: "));
let num2 = Number(prompt("Insira o Segundo Numero: "));
let num3 = Number(prompt("Insira o Terceiro Numero: "));
let resultado;

if (num1 > num2 && num1 > num3) {
    alert(num1);
}
else if (num2 > num1 && num2 > num3) {
    alert(num2);
} 
else {
    alert (num3);
}
*/

let peso = Number(prompt("Insira seu Peso: (Ex: 80) ")); // PASSO 1 - SOLICITAR O PESO DO USUARIO
let alturaTexto = prompt("Insira sua Altura: (Ex: 1.80) "); // PASSO 2 - SOLICITAR A ALTURA DO USUARIO
let altura = Number(alturaTexto.replace(',', '.'));
let imc = peso / (altura * altura); // PASSO 3 - PROCESSAMENTO MATEMATICO

if (imc <= 18.5){ // PASSO 4 - CLASSIFICAÇÃO OFICIAL (OMS)
    alert(`Abaixo do Peso`);
}
else if(imc >= 18.5 && imc <= 24.9){
    alert(`Peso normal`);
}else if (imc >= 25 && imc <= 29.9){
    alert(`Sobrepeso`);
}else{
    alert(`Obesidade`);
}

