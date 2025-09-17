function jugar(eleccionJugador) {
  const opciones = ["piedra", "papel", "tijera"];
  const eleccionCPU = opciones[Math.floor(Math.random() * 3)];

  let resultado = "";

  if (eleccionJugador === eleccionCPU) {
    resultado = "Empate 😐";
  } else if (
    (eleccionJugador === "piedra" && eleccionCPU === "tijera") ||
    (eleccionJugador === "papel" && eleccionCPU === "piedra") ||
    (eleccionJugador === "tijera" && eleccionCPU === "papel")
  ) {
    resultado = "¡Ganaste! 🎉 (" + eleccionJugador + " vence a " + eleccionCPU + ")";
  } else {
    resultado = "Perdiste 😢 (" + eleccionCPU + " vence a " + eleccionJugador + ")";
  }

  document.getElementById("resultado").innerText = resultado;

  // Enviar resultado a PHP
  document.getElementById("resultadoInput").value = resultado;
  document.getElementById("formResultado").submit();
}