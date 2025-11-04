// Algoritmo para contar ocurrencia de 'a' en un texto
let nombre = 'Sebastian David Fuentes Hernandez';
let tamano = nombre.length;
let contador = 0;

if (tamano > 0) {
    for (let i = 0; i <= tamano; i++) {
        if (nombre.charAt(i) === 'a' || nombre.charAt(i) === 'A') {
            contador++;
        }
    }
}
console.log('El texto "' + nombre + '" tiene ' + contador + ' ocurrencias de la letra "a"');



