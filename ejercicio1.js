/*
## 1. Clase "Círculo"
Crea una clase llamada `Circulo` que reciba un radio en su constructor y tenga dos métodos:
- `area()`: Retorna el área del círculo.
- `perimetro()`: Retorna el perímetro del círculo.

**Ejemplo de uso:**  
```js
const c = new Circulo(5);
console.log(c.area()); // 78.54
console.log(c.perimetro()); // 31.42
```
*/

class circulo {
    constructor(radio) {
        this.radio = radio;
    }

    area() {
        const resultadoArea = Math.PI * (this.radio * this.radio);
        return resultadoArea.toFixed(2);
        /// return (Math.PI * (this.radio * this.radio)).toFixed(2)
    }

    perimetro() {
        const resultadoPeri = 2 * Math.PI * this.radio;
        return resultadoPeri.toFixed(2);
        /// return (2 * Math.PI * this.radio).toFixed(2)
    }
}

const c = new circulo(5);
console.log(c.area());
console.log(c.perimetro());


