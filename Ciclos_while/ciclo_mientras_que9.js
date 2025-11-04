/* implementa una funcion que calcule la suma de los cuadrados 
de los primeros N numeros naturale */
let N = 5;
let sumaCuadrados = 0;
let i = 1;
while (i <= N) {
    sumaCuadrados += i * i;
    i++;
}
console.log(sumaCuadrados);