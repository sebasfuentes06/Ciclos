/* implementa una funcion que calcule la suma de los cuadrados 
de los primeros N numeros naturale */ 

function sumaCuadrados(n){
    let suma = 0;
    for (let i = 1; i <= n; i++){
        suma += i * i;
    }
    return suma;
}
let N = 5;
let resultado = sumaCuadrados(N);
console.log("La suma de los cuadrados de los primeros " + N + " numeros naturales es: " + resultado);

