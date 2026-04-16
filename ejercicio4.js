/**
 ## 4. Método "promedio" en una clase "Estudiante"
Crea una clase `Estudiante` que reciba un nombre y un array de calificaciones en su constructor. Agrega un método `promedio()` que calcule el promedio de las calificaciones.

**Ejemplo de uso:**
```js
const estudiante = new Estudiante("Ana", [90, 80, 100, 70]);
console.log(estudiante.promedio()); // 85
 */


class Estudiante {
  constructor(nombre, calificaciones) {
    this.nombre = nombre;
    this.calificaciones = calificaciones;
  }

  promedio() {

    if (this.calificaciones.length === 0) return 0;

    const suma = this.calificaciones.reduce((acumulador, nota) => acumulador + nota, 0);
    return suma / this.calificaciones.length;
  }
}

const estudiante = new Estudiante("Ana", [90, 80, 100, 70]);
console.log(`El promedio de ${estudiante.nombre} es: ${estudiante.promedio()}`); 