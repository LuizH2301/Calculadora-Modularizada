// Criar uma funcão de divisão para calculadora

function divisao(a, b) {
    if (b === 0) {
        return 'Não é possível dividir por zero';
    }
    return a / b;
}

// exportar a função de divisão para ser usada em outros arquivos

module.exports = divisao;