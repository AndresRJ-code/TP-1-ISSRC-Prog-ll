/**
 ## 8. Agrupar personas por ciudad
Crea una función `agruparPorCiudad` que reciba un array de objetos con la estructura `{nombre, ciudad}` y retorne un objeto donde las claves sean las ciudades y los valores sean arrays con los nombres de las personas de cada ciudad.

**Ejemplo de uso:**
```js
const personas = [
    { nombre: "Juan", ciudad: "Madrid" },
    { nombre: "Ana", ciudad: "Barcelona" },
    { nombre: "Carlos", ciudad: "Madrid" },
    { nombre: "Luis", ciudad: "Sevilla" },
    { nombre: "Elena", ciudad: "Barcelona" }
];

console.log(agruparPorCiudad(personas));
// {
//     Madrid: ["Juan", "Carlos"],
//     Barcelona: ["Ana", "Elena"],
//     Sevilla: ["Luis"]
// }
*/

const personas = [
    { nombre: "Juan", ciudad: "Madrid" },
    { nombre: "Ana", ciudad: "Barcelona" },
    { nombre: "Carlos", ciudad: "Madrid" },
    { nombre: "Luis", ciudad: "Sevilla" },
    { nombre: "Elena", ciudad: "Barcelona" }
];

function agruparPorCiudad(arrayPersonas) {
    return arrayPersonas.reduce((ciudades, persona) => {

        if(!ciudades[persona.ciudad]) {
            ciudades[persona.ciudad] = [persona.nombre]
        } else {
            ciudades[persona.ciudad].push(persona.nombre)
        }

        return ciudades;
    }, {})
}

const resultado = agruparPorCiudad(personas);
console.log(resultado)
