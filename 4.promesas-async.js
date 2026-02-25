// 1. Promesas
// 1.1 Fabricar promesa
const promesa = new Promise((resolve, reject) => {
  const random = Math.random();
  setTimeout(() => {
    if (random < 0.5) {
      resolve('✅ Datos cargados con éxito');
    } else {
      reject('❌ Los datos no pudieron ser cargados');
    }
  }, 2000);
});

// 1.2 Consumir la promesa con .then()
// promesa
//   .then((respuesta) => console.log(respuesta))
//   .catch((error) => console.log(error));

// Async Await
const obtenerDatos = async () => {
  try {
    console.log('Cargando datos...');
    const respuesta = await promesa;
    console.log('exito', respuesta);
  } catch (error) {
    console.log('error', error);
  }
};
obtenerDatos();

// Ejemplo de callback hell con promesas (Promise Hell)
function procesarCompra(usuarioId) {
  buscarUsuario(usuarioId)
    .then((usuario) => {
      console.log('Usuario encontrado:', usuario);

      buscarPermisosUsuario(usuario.id)
        .then((permisos) => {
          console.log('Permisos', permisos);

          buscarCarrito(usuario.id)
            .then((carrito) => {
              console.log('Carrito:', carrito);
              procesarPago(carrito.id)
                .then((resultado) => {
                  console.log('Pago exitoso', resultado);
                })
                .catch((error) => console.error('Error al pagar', error));
            })
            .catch((error) => console.log(error));
        })
        .catch((error) => console.log(error));
    })
    .catch((error) => console.log(error));
}

// Arreglando el infierno con ASYNC/AWAIT
const procesarCompraAsync = async (usuarioId) => {
  try {
    const usuario = await buscarUsuario(usuarioId);
    console.log('Usuario encontrado', usuario);

    const permisos = await buscarPermisos(usuario.id);
    console.log('Permisos:', permisos);

    const carrito = await buscarcarrito(usuario.id);
    console.log('Carrito', carrito);

    const resultado = await procesarPago(carrito.id);
    console.log('Pago exitoso', resultado);
  } catch (error) {
    console.log('Hubo un error en el proceso', error);
  }
};
