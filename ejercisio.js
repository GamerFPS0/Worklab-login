const suma1 = 5;
const suma2 = 10;

const resultado = suma1 + suma2;
console.log(`El resultado de la suma es: ${resultado}`);


const persona1 = {
    nombre: "Michael",
    edad: 25,
    profesion: "Desarrollador",

    volar() {
        console.log("Estoy volando, me llamo " + this.nombre + " y tengo " + this.edad + " años." + " y soy " + this.profesion);
    }
};
persona1.volar();

const fruta = ["manzana", "banana", "naranja", "pera", "kiwi", "melón", "papaya", "granada" ];

const filtrado = fruta.filter(fruta => /^(?:[^a]*a){3,}[^a]*$/.test(fruta));
console.log(filtrado);
