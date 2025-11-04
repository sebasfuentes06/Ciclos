// Algoritmo para contar ocurrencia de 'a' en un texto
let texto = "Sebastian David Fuentes Hernandez";
let contador = 0;
let i = 0;
while (i < texto.length) {
    if (texto[i] === 'a') {
        contador++;
    }
    i++;
}
console.log('la letra a aparece ' + contador + ' veces en el texto');  