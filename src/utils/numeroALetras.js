const unidades = [
  '', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'
];
const especiales10 = [
  'diez', 'once', 'doce', 'trece', 'catorce', 'quince',
  'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve'
];
const decenas = [
  '', '', 'veinte', 'treinta', 'cuarenta', 'cincuenta',
  'sesenta', 'setenta', 'ochenta', 'noventa'
];
const centenas = [
  '', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos',
  'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'
];

export function numeroALetras(num) {
  if (num === 0) return 'cero';
  if (num === 1000) return 'mil';

  let resultado = '';

  // Centenas
  const c = Math.floor(num / 100);
  const resto = num % 100;

  if (c === 1 && resto === 0) {
    return 'cien';
  }
  if (c > 0) {
    resultado += centenas[c] + ' ';
  }

  // Decenas y unidades
  if (resto < 10) {
    resultado += unidades[resto];
  } else if (resto < 20) {
    resultado += especiales10[resto - 10];
  } else {
    const d = Math.floor(resto / 10);
    const u = resto % 10;
    if (d === 2) {
      resultado += u === 0 ? 'veinte' : 'veinti' + unidades[u];
    } else {
      resultado += decenas[d];
      if (u > 0) {
        resultado += ' y ' + unidades[u];
      }
    }
  }

  return resultado.trim();
}