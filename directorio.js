const fs = require("fs");

let clientes = [
  { id: 1, nombre: "Juan Perez" },
  { id: 2, nombre: "Maria Gomez" },
  { id: 3, nombre: "Carlos Torres" }
];

let productos = [
  { id: 1, nombre: "Arroz 1kg", precio: 4500 },
  { id: 2, nombre: "Azucar 1kg", precio: 3800 },
  { id: 3, nombre: "Panela 1kg", precio: 5000 }
];

const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout
});

function preguntar(texto) {
  return new Promise(resolve => {
    readline.question(texto, r => resolve(r));
  });
}

function listarClientes() {
  console.log("\nClientes:");
  clientes.forEach(c => console.log(c.id + ". " + c.nombre));
}

async function agregarCliente() {
  const nombre = await preguntar("Ingrese nombre del cliente: ");
  const id = clientes.length + 1;
  clientes.push({ id, nombre });
  console.log("Cliente agregado.\n");
}

async function crearFactura() {
  listarClientes();
  const idCliente = await preguntar("\nSeleccione cliente por ID: ");
  const cliente = clientes.find(c => c.id == idCliente);

  if (!cliente) {
    console.log("Cliente no encontrado.");
    return;
  }

  console.log("\nProductos disponibles:");
  productos.forEach(p => console.log(p.id + ". " + p.nombre + " - $" + p.precio));

  const idProd = await preguntar("\nSeleccione producto por ID: ");
  const producto = productos.find(p => p.id == idProd);

  if (!producto) {
    console.log("Producto no valido.");
    return;
  }

  const cantidad = await preguntar("Cantidad: ");

  const subtotal = producto.precio * cantidad;
  const iva = subtotal * 0.19;
  const total = subtotal + iva;

  const factura = 
`FACTURA

Cliente: ${cliente.nombre}
Producto: ${producto.nombre}
Cantidad: ${cantidad}
Precio Unitario: $${producto.precio}

Subtotal: $${subtotal}
IVA (19%): $${iva}
TOTAL: $${total}
`;

  fs.writeFileSync("factura.txt", factura);
  console.log("\nFactura creada. Archivo: factura.txt\n");
}

async function menu() {
  console.log(`
MENU
1. Listar clientes
2. Agregar cliente
3. Crear factura
4. Salir
`);

  const op = await preguntar("Opcion: ");

  if (op == "1") listarClientes();
  else if (op == "2") await agregarCliente();
  else if (op == "3") await crearFactura();
  else if (op == "4") {
    console.log("Saliendo...");
    readline.close();
    return;
  } else console.log("Opcion invalida.");

  menu();
}

menu();
module.exports={
    mensaje: "mensaje"
}
