// Botón que cambia entre claro.css y oscuro.css
const boton = document.getElementById('botonModo');
const hoja = document.getElementById('hojaColores');

function ponerClaro() {
  hoja.href = '../styles/claro.css';
  boton.textContent = '🌙 Modo oscuro';
  localStorage.setItem('modo', 'claro');
}

function ponerOscuro() {
  hoja.href = '../styles/oscuro.css';
  boton.textContent = '☀️ Modo claro';
  localStorage.setItem('modo', 'oscuro');
}

// Al cargar la página: recordar el último modo elegido
if (localStorage.getItem('modo') === 'oscuro') {
  ponerOscuro();
} else {
  ponerClaro();
}

// Al pulsar el botón: cambiar al otro modo
boton.addEventListener('click', function () {
  if (localStorage.getItem('modo') === 'oscuro') {
    ponerClaro();
  } else {
    ponerOscuro();
  }
});
