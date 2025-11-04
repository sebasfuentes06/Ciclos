/* desarrolla una funcion que genera y devuelva los
primero N terminos de la serie de fibonacci */

function generarFibonacci(n){
    let fibonacci = []; 
    for (let i = 0; i < n; i++){
        if (i === 0){
            fibonacci.push(0);
        } else if (i === 1){
            fibonacci.push(1);    
        } else {
            let siguienteTermino = fibonacci[i - 1] + fibonacci[i - 2];
            fibonacci.push(siguienteTermino);    
        }
    }
    return fibonacci;
}let N = 10;
let serieFibonacci = generarFibonacci(N);
console.log("Los primeros " + N + " terminos de la serie de Fibonacci son: ");    
for (let i = 0; i < serieFibonacci.length; i++){
    if (i < serieFibonacci.length - 1){
        process.stdout.write(serieFibonacci[i] + ", ");
    } else {
        console.log(serieFibonacci[i]);    

}
        }
