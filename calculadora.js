let operandoA = 0;
let operandoB = 0;
let operacion = "";

function init() {
  const display = document.getElementById("display");
  const botones = document.querySelectorAll("button");

  botones.forEach(boton => {
    boton.onclick = () => {
      const id = boton.id;
      if (!isNaN(id)) {
        display.textContent += id;
      } else if (id === "reset") {
        resetear();
        display.textContent = "";
      } else if (id === "igual") {
        operandoB = parseFloat(display.textContent);
        display.textContent = resolver();
      } else {
        operandoA = parseFloat(display.textContent);
        operacion = id;
        limpiar(display);
      }
    };
  });
}

function limpiar(display) {
  display.textContent = "";
}

function resetear() {
  operandoA = 0;
  operandoB = 0;
  operacion = "";
}

function resolver() {
  switch (operacion) {
    case "sumar": return operandoA + operandoB;
    case "restar": return operandoA - operandoB;
    case "multiplicar": return operandoA * operandoB;
    case "dividir": return operandoA / operandoB;
    default: return 0;
  }
}

window.onload = init;
