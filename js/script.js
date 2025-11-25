// Problema 2

function calcularDia() {
    
      const diaNumero = parseInt(document.getElementById('dia').value);
      const resultadoDiv = document.getElementById('resultado2');

      if (diaNumero === 0) {
        alert("El valor no puede ser 0, ingresa un número entre 1 y 365.");
        return; 
      }

      if (diaNumero > 365 ) {
        alert("El valor no puede ser mayor de 365.");
        return; 
      }

        const meses = [
            { nombre: "enero", dias: 31 },
            { nombre: "febrero", dias: 28 },
            { nombre: "marzo", dias: 31 },
            { nombre: "abril", dias: 30 },
            { nombre: "mayo", dias: 31 },
            { nombre: "junio", dias: 30 },
            { nombre: "julio", dias: 31 },
            { nombre: "agosto", dias: 31 },
            { nombre: "septiembre", dias: 30 },
            { nombre: "octubre", dias: 31 },
            { nombre: "noviembre", dias: 30 },
            { nombre: "diciembre", dias: 31 },
        ];

        let diaRestante = diaNumero;
        let mesActual = 0;

        while (diaRestante > meses[mesActual].dias) {
            diaRestante -= meses[mesActual].dias;
            mesActual++;
        }

        const diaFormateado = diaRestante.toString().padStart(2, '0');
        const mesFormateado = (mesActual + 1).toString().padStart(2, '0');

        resultadoDiv.textContent = `Número en día: ${diaNumero}, corresponde al ${diaFormateado} de ${meses[mesActual].nombre} (${mesFormateado})`;

        resultadoDiv.style.paddingTop = '10px';
        resultadoDiv.style.fontWeight = 'bold';
};
