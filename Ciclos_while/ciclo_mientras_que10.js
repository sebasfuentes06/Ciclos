/* desarrolla una funcion que genera y devuelva los
primero N terminos de la serie de fibonacci */
let N = 10;
let fibonacci = [];
let a = 0, b = 1;
let i = 0;
while (i < N) {
    fibonacci.push(a);
    let c = a + b;
    a = b;
    b = c;
    i++;
}
console.log(fibonacci);