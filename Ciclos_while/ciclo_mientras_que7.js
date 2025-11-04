/* Desarrolle una funcion que encuentre y  devuelva el numero
mas grande de un array utilizando un ciclo for */

let numeros = [4,5,2,3,8,10,3,4,7,9,20];
let maximo = numeros[0];
let i = 0; 
while (i < numeros.length) {
    if (numeros[i] > maximo) {
        maximo = numeros[i];
    }
    i++;
}
console.log(maximo);
