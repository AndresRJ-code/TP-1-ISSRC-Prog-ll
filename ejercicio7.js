/**
  ## 7. Contar el total de un carrito de compras
Crea una función `calcularTotal` que reciba un array de objetos representando productos con las propiedades `{nombre, precio, cantidad}` y retorne el total a pagar.

**Ejemplo de uso:**
```js
const carrito = [
    { nombre: "Laptop", precio: 1000, cantidad: 2 },
    { nombre: "Mouse", precio: 50, cantidad: 3 },
    { nombre: "Teclado", precio: 80, cantidad: 1 }
];

console.log(calcularTotal(carrito)); // 2280
*/
const carrito = [
    { nombre: "Laptop", precio: 1000, cantidad: 2 },
    { nombre: "Mouse", precio: 50, cantidad: 3 },
    { nombre: "Teclado", precio: 80, cantidad: 1 }
];

function calcularTotal(datos) {

    const totalAPagar = datos.reduce((acum, data) => acum + (data.precio * data.cantidad), 0);
    return totalAPagar;
}

console.log(calcularTotal(carrito));