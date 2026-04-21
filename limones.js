let canvas = document.getElementById("areaJuegos");
let ctx = canvas.getContext("2d");

let personajeAncho = 40;
let personajeAlto = 60;
let personajeX = canvas.width / 2 - personajeAncho / 2;
let personajeY = canvas.height - 20 - personajeAlto;
let puntaje = 0;
let gameLoop;

function iniciarJuego() {
  puntaje = 0;
  document.getElementById("txtPuntaje").textContent = 0;
  personajeX = canvas.width / 2 - personajeAncho / 2;
  personajeY = canvas.height - 20 - personajeAlto;
  clearInterval(gameLoop);
  gameLoop = setInterval(actualizar, 30);
}

function actualizar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dibujarSuelo();
  dibujarPersonaje();
}

function dibujarSuelo() {
  ctx.fillStyle = "blue";
  ctx.fillRect(0, canvas.height - 20, canvas.width, 20);
}
// mover personaje
function dibujarPersonaje() {
  ctx.fillStyle = "yellow";
  ctx.fillRect(personajeX, personajeY, personajeAncho, personajeAlto);
}
// mover de izquierda a derecha 
function moverIzquierda() { if (personajeX > 0) personajeX -= 20; }
function moverDerecha() { if (personajeX + personajeAncho < canvas.width) personajeX += 20; }
function bajarEstrella() {}


iniciarJuego();