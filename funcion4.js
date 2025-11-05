class persona{
    constructor (nombre, apellido, edad){
        this.nombre = nombre;
        this.apellido = apellido;
        this.edad = edad;
    }
    saludar(){
        return `Hola, mi nombre es ${this.nombre} ${this.apellido} y tengo ${this.edad} años.`;
    } 

cumpleanios(){
    this.edad +=1;
}
}
const persona1 = new persona ("Sebastian", "Borda", 19);
console.log(persona1.saludar());
persona1.cumpleanios();
console.log("Feliz cumpleaños! Ahora tienes " + persona1.edad + " años.");