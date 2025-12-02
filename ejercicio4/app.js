import libreria from 'prompt-sync';
const operacion = libreria();

const nota1 = 4.5;
const nota2 = 3.8;
const nota3 = 2.9; 
const nota4 = 4.0;

let suma = nota1 + nota2 + nota3 + nota4;
let promedio = (nota1 + nota2 + nota3 + nota4) / 4;
let expresion= (nota1+nota2)*(nota3+nota4)/2

console.log(`las estadisticas de las calificaciones son: 
  La suma de ellas: ${suma.toFixed(2)}
  El promedio: ${promedio.toFixed(2)}
  Resultado de la expresion es ${expresion.toFixed(2)}`);
