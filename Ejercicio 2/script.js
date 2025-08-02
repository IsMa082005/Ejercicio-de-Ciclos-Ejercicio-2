function calcularPromedio() {
  let suma = 0;
  let calificaciones = [];

  for (let i = 1; i <= 4; i++) {
    let nota;
    do {
      nota = prompt(`Ingrese la calificación #${i} (0 - 100):`);
      if (nota === null) return; // Si cancela el prompt
      nota = parseFloat(nota);
    } while (isNaN(nota) || nota < 0 || nota > 100);

    calificaciones.push(nota);
    suma += nota;
  }

  const promedio = suma / 4;
  const resultado = document.getElementById('resultado');

  resultado.innerHTML = `
    Calificaciones ingresadas: ${calificaciones.join(", ")}<br>
    Promedio: ${promedio.toFixed(2)}<br>
    Estado: <span class="${promedio >= 61 ? 'text-success' : 'text-danger'}">
      ${promedio >= 61 ? 'Aprobado' : 'Reprobado'}
    </span>
  `;
}
