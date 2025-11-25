function calcularCalificacion() {
    const form = document.querySelector("form");
    const parcial1 = parseFloat(form.elements[0].value) || 0;
    const parcial2 = parseFloat(form.elements[1].value) || 0;
    const parcial3 = parseFloat(form.elements[2].value) || 0;

    const promedioParciales = (parcial1 + parcial2 + parcial3) / 3;
    const notaParcialesPonderada = promedioParciales * 0.6;

    const calificaciones = { A: 90, B: 80, C: 70, D: 60, F: 0 };

    let resultados = "";

    for (const [letra, notaMinima] of Object.entries(calificaciones)) {
        let notaFinalNecesaria = (notaMinima - notaParcialesPonderada) / 0.4;

        if (notaFinalNecesaria > 100) {
            resultados += `Para obtener ${letra} es imposible alcanzarlo.\n`;
        } else if (notaFinalNecesaria <= 0) {
            resultados += `Para obtener ${letra} ya no se necesita examinarse.\n`;
        } else {
            resultados += `Para obtener ${letra} necesitas al menos un ${notaFinalNecesaria.toFixed(2)} en el examen final.\n`;
        }
    }


    let resultadoElemento = document.getElementById("resultadoCalculo");
    if (!resultadoElemento) {
        resultadoElemento = document.createElement("pre");
        resultadoElemento.id = "resultadoCalculo";
        resultadoElemento.style.color = "#31708f";
        resultadoElemento.style.backgroundColor = "#d9edf7";
        resultadoElemento.style.border = "1px solid #bce8f1";
        resultadoElemento.style.padding = "10px";
        resultadoElemento.style.marginTop = "10px";
        form.appendChild(resultadoElemento);
    }

    resultadoElemento.textContent = resultados;
}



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

function calcularNuminverso(numId, resultadoId) {
    const inputElement = document.getElementById(numId);
    const resultado = document.getElementById(resultadoId);
 
    const rawValue = inputElement.value;
    const num = parseInt(rawValue, 10);

    
    if (isNaN(num) || num < 0 || !Number.isInteger(parseFloat(rawValue))) {
        resultado.textContent = "Número inválido. Ingrese un entero positivo.";
        resultado.style.color = "red";
        return;
    }
    
    if (num === 0) {
        resultado.textContent = `El número ${num} invertido es: 0`;
        resultado.style.color = "#27ae60";
        return;
    }


    let inverted = 0;
    let temp = num; 

    while (temp > 0) {
        
        inverted = inverted * 10 + (temp % 10);
      
        temp = Math.floor(temp / 10); 
    }

    resultado.textContent = `El número ${num} invertido es: ${inverted}`;
    resultado.style.color = "#27ae60";
}