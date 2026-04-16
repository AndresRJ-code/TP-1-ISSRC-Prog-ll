/**
## 5. Contar ocurrencias en un array
Crea una función llamada `contarOcurrencias` que reciba un array y un valor, y retorne cuántas veces aparece ese valor en el array.

**Ejemplo de uso:**
```js
console.log(contarOcurrencias([1, 2, 3, 1, 4, 1], 1)); // 3
console.log(contarOcurrencias(["a", "b", "a", "c", "a"], "a")); // 3 
*/

function contarOcurrencias(array, valor) {

    const coincidencias = array.filter( numer => numer === valor);
    return coincidencias.length;

}

console.log(contarOcurrencias([1, 2, 3, 1, 4, 1], 1)); // 2
console.log(contarOcurrencias(["a", "b", "a", "c", "z"], "a")); // 3 

