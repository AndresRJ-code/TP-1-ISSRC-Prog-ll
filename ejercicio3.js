/**
 ## 3. Filtrar números pares
Escribe una función llamada `filtrarPares` que reciba un array de números y devuelva un nuevo array solo con los números pares.

**Ejemplo de uso:**
```js
console.log(filtrarPares([1, 2, 3, 4, 5, 6])); // [2, 4, 6]
 */
const numeros = [1, 2, 3, 4, 5, 6];


function filtrarPares(lista) {

    return lista.filter(num => num % 2 === 0); 

}

console.log(filtrarPares(numeros));