import libreria from 'prompt-sync';
const operacion = libreria();

const segundosR = 7200;
let dias = segundosR / 86400;
let horas = segundosR / 3600;
let minutos = segundosR / 60;


console.log(`El tiempo que el aprendiz registro es: ${dias} dias ${horas} horas ${minutos} minutos`);
