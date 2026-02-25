let edad = 18;
edad = 28;
// let edad = true // no se puede re-declarar

const rut = '1.111.111-1';
// rut = 'Juan';
// console.log(rut); // no se puede reasignar valor!

function saludarTradicional(nombre) {
  return 'Hola ' + nombre;
}

const saludarFlecha = (nombre) => `Hola ${nombre}`;
console.log(saludarFlecha('Juanin'));
