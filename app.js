const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Exibe o menu principal
function Menu() {
    console.log('\n=== MENU ===');
    console.log('1. Classificador de categorias de nadadores');
    console.log('2. Calcular média de 3 notas');
    console.log('3. Crédito especial (banco)');
    console.log('4. Calcular valor total da compra');
    console.log('5. Opção 5');
    console.log('0. Sair');
}

// Função 1: Classificação de nadadores
function nadador(idade) {
    if (idade >= 5 && idade <= 7) {
        console.log("Categoria Infantil A");
    } else if (idade >= 8 && idade <= 10) {
        console.log("Categoria Infantil B");
    } else if (idade >= 11 && idade <= 13) {
        console.log("Categoria Juvenil A");
    } else if (idade >= 14 && idade <= 17) {
        console.log("Categoria Juvenil B");
    } else if (idade >= 18) {
        console.log("Categoria Sênior");
    } else {
        console.log("Idade inválida para classificação.");
    }
    opcao();
}

// Função 2: Calcular média de 3 notas
function calcularMedia() {
    rl.question('Digite a primeira nota: ', (n1) => {
        rl.question('Digite a segunda nota: ', (n2) => {
            rl.question('Digite a terceira nota: ', (n3) => {
                rl.question('\nEscolha o tipo de média:\n1 - Aritmética\n2 - Ponderada (3,3,4)\n3 - Harmônica\nDigite a opção: ', (tipo) => {
                    const nota1 = parseFloat(n1);
                    const nota2 = parseFloat(n2);
                    const nota3 = parseFloat(n3);

                    let media;

                    switch (tipo) {
                        case '1':
                            media = (nota1 + nota2 + nota3) / 3;
                            console.log(`Média Aritmética: ${media.toFixed(2)}`);
                            break;
                        case '2':
                            media = ((nota1 * 3) + (nota2 * 3) + (nota3 * 4)) / 10;
                            console.log(`Média Ponderada: ${media.toFixed(2)}`);
                            break;
                        case '3':
                            if (nota1 !== 0 && nota2 !== 0 && nota3 !== 0) {
                                media = 3 / ((1 / nota1) + (1 / nota2) + (1 / nota3));
                                console.log(`Média Harmônica: ${media.toFixed(2)}`);
                            } else {
                                console.log("Não é possível calcular a média harmônica com nota zero.");
                            }
                            break;
                        default:
                            console.log("Opção de média inválida.");
                    }

                    opcao(); // Volta ao menu
                });
            });
        });
    });
}

// Função 3: Calcular crédito com base no saldo médio
function calcularCredito() {
    rl.question('Digite o saldo médio do cliente: ', (inputSaldo) => {
        const saldoMedio = parseFloat(inputSaldo);
        let credito = 0;

        if (saldoMedio <= 200) {
            credito = 0;
        } else if (saldoMedio <= 400) {
            credito = saldoMedio * 0.20;
        } else if (saldoMedio <= 600) {
            credito = saldoMedio * 0.30;
        } else {
            credito = saldoMedio * 0.40;
        }

        console.log(`\nSaldo Médio: R$ ${saldoMedio.toFixed(2)}`);
        if (credito === 0) {
            console.log("Nenhum crédito disponível.");
        } else {
            console.log(`Crédito concedido: R$ ${credito.toFixed(2)}`);
        }

        opcao(); // Volta ao menu
    });
}

// Função 4: Calcular valor total da compra
function calcularPrecoTotal() {
    rl.question('Digite o código do produto (1 a 5): ', (codigoInput) => {
        const codigo = parseInt(codigoInput);

        rl.question('Digite a quantidade comprada: ', (quantidadeInput) => {
            const quantidade = parseInt(quantidadeInput);

            // Tabela de preços dos produtos
            let precoUnitario;

            switch (codigo) {
                case 2:
                    precoUnitario = 32.00;
                    break;
                case 3:
                    precoUnitario = 45.00;
                    break;
                case 4:
                    precoUnitario = 37.00;
                    break;
                case 5:
                    precoUnitario = 32.00;
                    break;
                case 6:
                    precoUnitario = 45.00;
                    break;
                default:
                    console.log("Código de produto inválido.");
                    opcao();
                    return;
            }

            const total = precoUnitario * quantidade;

            console.log(`\nProduto código: ${codigo}`);
            console.log(`Quantidade comprada: ${quantidade}`);
            console.log(`Preço unitário: R$ ${precoUnitario.toFixed(2)}`);
            console.log(`Total a pagar: R$ ${total.toFixed(2)}`);

            opcao(); // Volta ao menu
        });
    });
}

//Função para calcular aumento de salário
function calcularAumentoSalarial() {
    rl.question('Digite o salário atual do funcionário: ', (salarioInput) => {
        const salario = parseFloat(salarioInput);

        rl.question('Digite o código do cargo (101-Gerente, 102-Engenheiro, 103-Técnico): ', (cargoInput) => {
            const cargo = parseInt(cargoInput);
            let percentual = 0;
            let cargoNome = '';

            switch (cargo) {
                case 101:
                    percentual = 0.10;
                    cargoNome = "Gerente";
                    break;
                case 102:
                    percentual = 0.20;
                    cargoNome = "Engenheiro";
                    break;
                case 103:
                    percentual = 0.30;
                    cargoNome = "Técnico";
                    break;
                default:
                    percentual = 0.40;
                    cargoNome = "Outro";
            }

            const aumento = salario * percentual;
            const novoSalario = salario + aumento;

            console.log(`\nCargo: ${cargoNome} (Código ${cargo})`);
            console.log(`Salário antigo: R$ ${salario.toFixed(2)}`);
            console.log(`Novo salário: R$ ${novoSalario.toFixed(2)}`);
            console.log(`Diferença: R$ ${aumento.toFixed(2)}`);

            opcao(); // Volta ao menu
        });
    });
}


// Controla o fluxo com base na opção digitada
function handleOption(option) {
    switch (option) {
        case '1':
            rl.question('Digite a idade do nadador: ', (idadeInput) => {
                const idade = Number(idadeInput);
                nadador(idade);
            });
            break;

        case '2':
            calcularMedia();
            break;

        case '3':
            calcularCredito();
            break;

        case '4':
            calcularPrecoTotal();
            break;

        case '5':
            calcularAumentoSalarial(); // Aqui está a nova função
            break;

        case '0':
            console.log('Saindo...');
            rl.close();
            break;

        default:
            console.log('Opção inválida!');
            opcao();
    }
}

// Exibe o menu e aguarda a entrada do usuário
function opcao() {
    Menu();
    rl.question('Escolha uma opção: ', handleOption);
}

// Inicia o programa
opcao();
