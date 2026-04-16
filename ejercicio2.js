/**
 ## 2. Función "mayorQue"
Escribe una función llamada `mayorQue` que reciba dos números y retorne cuál es mayor. Si son iguales, debe devolver `"Son iguales"`.

**Ejemplo de uso:**
```js
console.log(mayorQue(10, 5)); // 10
console.log(mayorQue(3, 8)); // 8
console.log(mayorQue(7, 7)); // "Son iguales"
 */

function mayorQue( a, b) {

    if( a > b ) {
        return ` El primer parametro ${a} es mayor que el segundo ${b}`;
    }
    if( a < b ) {
        return ` El segundo parametro ${b} es mayor que el primero ${a}`;
    } else{
        return `${a} y ${b} son iguales`;
    }
    
}

console.log(mayorQue(10,5));
console.log(mayorQue(3,8));
console.log(mayorQue(7,7));

// const resultado = mayorQue( 98, 98 );
// console.log(resultado);

