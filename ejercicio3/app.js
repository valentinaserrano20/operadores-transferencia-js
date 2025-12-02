import libreria from 'prompt-sync';
const operacion = libreria();

const piezasxh = 250;
const horast = 8;
const capacidadxcaja = 12;

let totalpiezas = piezasxh * horast;
let piezasS = totalpiezas % capacidadxcaja;
let cajasllenas = (totalpiezas-piezasS)/capacidadxcaja;

console.log(`la produccion en 8 horas en la fabrica hace: ${totalpiezas} piezas en total, ${cajasllenas} cajas llenas y ${piezasS} piezas sobrantes`);
