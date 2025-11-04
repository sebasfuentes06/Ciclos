/* escriba una fucion que calcule la media aritmetrica 
(promedio) ed lo numero en un array
*/
let numeros =[4,5,2,3,8,9,10,6];
let suma = 0;
let i = 0;
while (i < numeros.length) {
    suma += numeros[i];
    i++;
}
let promedio = suma / numeros.length;
console.log(promedio);