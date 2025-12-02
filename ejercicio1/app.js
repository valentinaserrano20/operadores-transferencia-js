import libreria from 'prompt-sync';
const operacion = libreria();
const personas = 4;
const transporte = 120000;
const alojamiento = 200000;
const alimentacion = 150000;

let aporte_fijo = 130000;


let total = transporte + alojamiento + alimentacion;

console.log(`El total de viaje es: ${total}`);

let division = total / personas;

console.log(`el total para cada uno es: ${division}`);

let sobrante = aporte_fijo - division;

console.log(`Como el aporte fijo supera el monto indicado, su sobrante es: ${sobrante}`);

