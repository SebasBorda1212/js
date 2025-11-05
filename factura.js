const fs = require('fs');

let productos = [
    { nombre: "HUEVOS", precio: 5000 },
    { nombre: "ARROZ ", precio: 8000 },
    { nombre: "PAPA", precio: 12000 },
    { nombre: "ACEITE", precio: 3000 },
    { nombre: "ZARAGOSA", precio: 15000 },
    { nombre: "LENTEJAS", precio: 7000 },
    { nombre: "GARBANZO", precio: 9500 },
    { nombre: "GASEOSA", precio: 10000 },
    { nombre: "CARNE", precio: 6000 },
    { nombre: "CROQUETAS", precio: 20000 }
];

const IVA = 0.19;

function generarFacturaTXT() {
    let subtotal = 0;
    let contenido = "FACTURA DE COMPRA\n-------------------------\n";

    productos.forEach((p) => {
        contenido += `${p.nombre} - $${p.precio}\n`;
        subtotal += p.precio;
    });

    let valorIVA = subtotal * IVA;
    let total = subtotal + valorIVA;

    contenido += "-------------------------\n";
    contenido += `Subtotal: $${subtotal}\n`;
    contenido += `IVA (19%): $${valorIVA}\n`;
    contenido += `TOTAL A PAGAR: $${total}\n`;
    contenido += "-------------------------\nGracias por su compra\n";

    fs.writeFileSync("factura.txt", contenido);
    console.log("Archivo factura.txt generado");
}

generarFacturaTXT();
