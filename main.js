const display = document.getElementById('display');
const botaoLimpar = document.getElementById('clear'); 
const botaoIgual = document.getElementById('igual');
const botoesNumero = document.querySelectorAll('.numero'); 
const botoesOperador = document.querySelectorAll('.operador'); 


let entradaAtual = '0'; 
let primeiroOperando = null; 
let operadorAtual = null;
let segundoOperando = null; 
let esperandoSegundoOperando = false; 


function atualizarDisplay() { 
    display.textContent = entradaAtual;
}


atualizarDisplay();

botoesNumero.forEach(button => {
    button.addEventListener('click', (event) => {
        const digito = event.target.textContent; 

        if (esperandoSegundoOperando === true) {
            entradaAtual += digito;  //concatena com a entrada atual
            esperandoSegundoOperando = false;
        } else {
            if (entradaAtual === '0' && digito !== '.') {
                entradaAtual = digito;
            
            } else if (digito === '.' && entradaAtual.includes('.')) {
                return; // Já tem um ponto, não adiciona outro
            } else {
                entradaAtual += digito;
            }
        }
        atualizarDisplay(); 
    });
});

botoesOperador.forEach(button => {
    if (button.id !== 'clear' && button.id !== 'igual') {
        button.addEventListener('click', (event) => {

            operadorAtual = event.target.textContent;
            entradaAtual += operadorAtual;  // concatenando a entrada atual com o operador desejado
            esperandoSegundoOperando = true; 
            atualizarDisplay(); 
        });
    }
});


botaoLimpar.addEventListener('click', () => { 
    entradaAtual = '0';
    primeiroOperando = null;
    operadorAtual = null; 
    esperandoSegundoOperando = false;
    atualizarDisplay(); 
});


function calcular(operando1, op, operando2) { 
    let x1 = parseFloat(operando1.replace(',', '.'));
    let x2 = parseFloat(operando2.replace(',', '.'));
    switch (op) {
        case '+':
            return x1 + x2;
        case '-':
            return x1 - x2;
        case 'x': 
            return x1 * x2;
        case '/':
            return x1 / x2;
        case '%': 
            return x1 % x2;
        default:
            return x2; // retorna o segundo operando se o operador for invalido
    }
}

botaoIgual.addEventListener('click', () => { 
    if ( entradaAtual === false) {
        return;
    }

    let separar = splitOperacao(entradaAtual);
    primeiroOperando = separar[0];
    operadorAtual = separar[1];
    segundoOperando = separar[2];

    console.log(separar)
 

    const resultado = calcular(primeiroOperando, operadorAtual, segundoOperando); 

    entradaAtual = String(resultado); 
    primeiroOperando = null; 
    operadorAtual = null;
    esperandoSegundoOperando = false; 

    atualizarDisplay(); 
});

function splitOperacao(str) {
    return str.split(/([+\-x/%])/); 
  }

atualizarDisplay(); 