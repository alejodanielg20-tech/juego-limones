let canvas = document.getElementById("areaJuegos");
let ctx = canvas.getContext("2d");

let personajeAncho = 40;
let personajeAlto = 60;
let personajeX = canvas.width / 2 - personajeAncho / 2;
let personajeY = canvas.height - 20 - personajeAlto;
let puntaje = 0;
let gameLoop;
let limonX = 50;
let limonY = 5;

function iniciarJuego() {
  puntaje = 0;
  document.getElementById("txtPuntaje").textContent = 0;
  personajeX = canvas.width / 2 - personajeAncho / 2;
  personajeY = canvas.height - 20 - personajeAlto;
  limonX = 50;
  limonY = 5;
  clearInterval(gameLoop);
  gameLoop = setInterval(actualizar, 30);
}

function actualizar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dibujarSuelo();
  dibujarPersonaje();
  pintarlimon();
}

function dibujarSuelo() {
  ctx.fillStyle = "blue";
  ctx.fillRect(0, canvas.height - 20, canvas.width, 20);
}

function dibujarPersonaje() {
  ctx.fillStyle = "yellow";
  ctx.fillRect(personajeX, personajeY, personajeAncho, personajeAlto);
}

function hayColision() {
  return (
    limonX < personajeX + personajeAncho &&
    limonX + 20 > personajeX &&
    limonY < personajeY + personajeAlto &&
    limonY + 20 > personajeY
  );
}

function moverIzquierda() {
  if (personajeX > 0) personajeX -= 20;
  if (hayColision()) alert("ATRAPADO");
}

function moverDerecha() {
  if (personajeX + personajeAncho < canvas.width) personajeX += 20;
  if (hayColision()) alert("ATRAPADO");
}

function bajarLimon() {
  limonY += 10;
  if (hayColision()) alert("ATRAPADO");
}

function pintarlimon() {
  ctx.fillStyle = "green";
  ctx.fillRect(limonX, limonY, 20, 20);
}

iniciarJuego();