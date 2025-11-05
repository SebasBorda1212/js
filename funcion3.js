function persona(nombre, apellido, edad) {
  this.nombre = nombre;
  this.apellido = apellido;
  this.edad = edad;
}

persona.prototype.saludar = function() {
  return `Hola, mi nombre es ${this.nombre} ${this.apellido} y tengo ${this.edad} años.`;
};

const persona1 = new persona("Sebastian", "Borda", 19);
console.log(persona1.saludar());

