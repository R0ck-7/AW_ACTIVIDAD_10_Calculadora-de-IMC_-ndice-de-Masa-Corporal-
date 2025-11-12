const inputPeso = document.getElementById('peso');
const inputAltura = document.getElementById('altura');
const btnCalcular = document.getElementById('btn-calcular');
const divResultado = document.getElementById('resultado');
const tituloCategoria = document.getElementById('titulo-categoria');
const valorIMC = document.getElementById('valor-imc');
const descripcionCategoria = document.getElementById('descripcion-categoria');

function calcularIMC() {
    const peso = parseFloat(inputPeso.value);
    const altura = parseFloat(inputAltura.value);
    
    if (isNaN(peso) || peso <= 0) {
        alert('Por favor, ingresa un peso válido (mayor que 0)');
        inputPeso.focus();
        return;
    }
    
    if (isNaN(altura) || altura <= 0) {
        alert('Por favor, ingresa una altura válida (mayor que 0)');
        inputAltura.focus();
        return;
    }
    
    let alturaMetros = altura;
    if (altura > 3) {
        alert(' Parece que ingresaste la altura en centímetros. Se convertirá a metros.');
        alturaMetros = altura / 100;
        inputAltura.value = alturaMetros;
    }
    
    const imc = peso / (alturaMetros * alturaMetros);
    
    let categoria = '';
    let descripcion = '';
    let color = '';
    
    if (imc < 18.5) {
        categoria = ' Bajo Peso';
        descripcion = 'Tu peso está por debajo del rango considerado saludable.';
        color = 'bajo-peso';
    } else if (imc < 25) {
        categoria = ' Peso Normal';
        descripcion = '¡Excelente! Tu peso se encuentra dentro del rango saludable.';
        color = 'normal';
    } else if (imc < 30) {
        categoria = ' Sobrepeso';
        descripcion = 'Tienes sobrepeso. Considera más actividad física.';
        color = 'sobrepeso';
    } else {
        categoria = ' Obesidad';
        descripcion = 'Tienes obesidad. Consulta con un médico.';
        color = 'obesidad';
    }
    
    tituloCategoria.textContent = categoria;
    valorIMC.textContent = imc.toFixed(1);
    descripcionCategoria.textContent = descripcion;
    divResultado.className = 'resultado ' + color;
    divResultado.style.display = 'block';
}

btnCalcular.addEventListener('click', calcularIMC);

inputAltura.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        calcularIMC();
    }
});