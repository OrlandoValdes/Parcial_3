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