/* escribe una fuction que calcule la potencia de un numero 
(base^exponente) utilizando un ciclo while, sin usar el operador de potencia */

let base = 2;
let exponente = 3;
let resultado = 1;
let i = 1;
while (i <= exponente) {
    resultado *= base;
    i++;
}
console.log(resultado);