/* Desarrolle una funcion que encuentre y  devuelva el numero
mas grande de un array utilizando un ciclo for */

let numeros = [4,5,2,3,8,10,3,4,7,9];

function encontrarMaximo(array){
    let maximo = array[0];
    for (let i = 1; i < array.length; i++){
        if (array[i] > maximo){
            maximo = array[i];
        }
    }    
    return maximo;  

}
let numeroMaximo = encontrarMaximo(numeros);
console.log("El numero mas grande es: " + numeroMaximo);
