/* Escriba una funcion que reciba un array de numero y
devuelva un nuevo array que contenga solo los numeros pares
*/

let numero = [4,3,6.7,1,9,10,345,234,560,4,10,20];
let numerosPares = [];
let i = 0;
while (i < numero.length) {
    if (numero[i] % 2 === 0) {
        numerosPares.push(numero[i]);
    }
    i++;
}
console.log(numerosPares);