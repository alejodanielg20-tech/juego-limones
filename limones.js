let canvas = document.getElementById("areaJuegos");
let ctx = canvas.getContext("2d");

let personajeAncho = 40;
let personajeAlto = 60;
let personajeX = canvas.width / 2 - personajeAncho / 2;
let personajeY = canvas.height - 20 - personajeAlto;
let puntaje = 0;
let gameLoop;
let limonX = canvas.width / 2;
let limonY = 5;

function iniciarJuego() {
  puntaje = 0;
  document.getElementById("txtPuntaje").textContent = 0;
  personajeX = canvas.width / 2 - personajeAncho / 2;
  personajeY = canvas.height - 20 - personajeAlto;
  limonX = canvas.width / 2;
  limonY = 5;
  clearInterval(gameLoop);
  gameLoop = setInterval(actualizar, 30);
}

function actualizar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dibujarSuelo();
  dibujarPersonaje();
  pintarlimon();     // ← aquí se dibuja en cada frame
}

function dibujarSuelo() {
  ctx.fillStyle = "blue";
  ctx.fillRect(0, canvas.height - 20, canvas.width, 20);
}

function dibujarPersonaje() {
  ctx.fillStyle = "yellow";
  ctx.fillRect(personajeX, personajeY, personajeAncho, personajeAlto);
}

function moverIzquierda() { if (personajeX > 0) personajeX -= 20; }
function moverDerecha() { if (personajeX + personajeAncho < canvas.width) personajeX += 20; }
function bajarLimon() {
  limonY += 10;  
}

function pintarlimon() {
  ctx.fillStyle = "green";
  ctx.fillRect(limonX, limonY, 20, 20);
}

iniciarJuego();