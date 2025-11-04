/* Escriba una funcion que reciba un array de numero y
devuelva un nuevo array que contenga solo los numeros pares
*/

let numeros =[4,3,6.7,1,9,10,345,234,560,4,10,20]
function filtrarPares(array){
    let arrayPares = [];
    for (let i=0; i<numeros.length; i++){
        if (numeros[i]%2===0){
            arrayPares.push(numeros[i]);
        }
    
    }
    return arrayPares;

}
let arrayPares = filtrarPares (numeros);
console.log(arrayPares);