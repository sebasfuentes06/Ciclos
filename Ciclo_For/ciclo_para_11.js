/* escribe una fuction que calcule la potencia de un numero 
(base^exponente) utilizando un ciclo for, sin usar el operador de potencia */

function calcularPotencia(base, exponente){
    let resultado = 1;
    for (let i = 0; i < exponente; i++){
        resultado *= base;
    }
    return resultado;
}   
let base = 2;
let exponente = 5;
let potencia = calcularPotencia(base, exponente);
console.log(base + " elevado a la " + exponente + " es: " + potencia);

