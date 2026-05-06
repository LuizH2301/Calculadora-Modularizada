// Criar uma calculadora que importe as funções de adição, subtração, multiplicação, divisão e porcentagem e permita ao usuário escolher qual operação deseja realizar.

// Importar as funções de adição, subtração, multiplicação, divisão e porcentagem

const adicao = require('./adicao/adicao.js');
const subtracao = require('./subtracao/subtracao.js');
const multiplicacao = require('./multiplicacao/multiplicacao.js');
const divisao = require('./divisao/divisao.js');
const porcentagem = require('./porcentagem/porcentagem.js');


// Criar uma função para ler a escolha do usuário e realizar a operação escolhida

function calculadora() {
    const readline = require('readline').createInterface({
        input: process.stdin,
        output: process.stdout
    });

    readline.question('Escolha a operação que deseja realizar (adição, subtração, multiplicação, divisão, porcentagem): ', (operacao) => {
        readline.question('Digite o primeiro número: ', (num1) => {
            readline.question('Digite o segundo número: ', (num2) => {
                num1 = parseFloat(num1);
                num2 = parseFloat(num2);
                switch (operacao) {
                    case 'adição':
                        console.log(adicao(num1, num2));
                        break;
                    case 'subtração':
                        console.log(subtracao(num1, num2));
                        break;
                    case 'multiplicação':
                        console.log(multiplicacao(num1, num2));
                        break;
                    case 'divisão':
                        console.log(divisao(num1, num2));
                        break;
                    case 'porcentagem':
                        console.log(porcentagem(num1, num2));
                        break;
                    default:
                        console.log('Operação inválida');
                }
                readline.close();
            });
        });
    });
}

calculadora();