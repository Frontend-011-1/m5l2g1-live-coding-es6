// Destructuring de objetos
console.log('\nDestructuring de objetos');
const usuario = {
  id: 1,
  nombre: 'Juanin',
  apellido: 'Pérez',
  edad: 30,
  direccion: {
    calle: 'Calle',
    numero: 1,
    comuna: 'Ñuñoa',
  },
};

const { nombre, edad, direccion } = usuario;
const { comuna } = direccion;

console.log(`El usuario ${nombre} tiene ${edad} años. Vive en ${comuna}`);

// Destructuring de arrays
console.log('\nDestructuring de arrays');
const personas = [
  {
    nombre: 'Juanin',
    edad: 30,
  },
  {
    nombre: 'Sofía',
    edad: 50,
  },
  {
    nombre: 'Juanita',
    edad: 30,
  },
];

const [juanin, , juanita] = personas;
console.log(juanin, juanita);

// Operador Spread
console.log('\nOperador Spread');
const numeros = [1, 2, 3];
const otrosNumeros = [6, 8, 9];
const masNumeros = [...numeros, ...otrosNumeros, 10, 20, 30];
console.log(masNumeros);

// Operador Rest
function sumar(...numeros) {
  return numeros.reduce((acumulador, numero) => acumulador + numero, 0);
}
console.log(sumar(1, 2, 3, 4));
