/* app.js - Amigo Secreto (versión: ocultar lista al sortear)
   - Añade nombres, muestra lista, al sortear solo muestra ganador.
*/

let amigos = [];

/* Referencias DOM */
const inputNombre = document.getElementById('amigo');
const listaAmigosEl = document.getElementById('listaAmigos');
const resultadoEl = document.getElementById('resultado');
const btnSortear = document.getElementById('btnSortear'); 


function renderLista() {
 
  listaAmigosEl.style.display = ""; 
  listaAmigosEl.innerHTML = "";

  for (let i = 0; i < amigos.length; i++) {
    const nombre = amigos[i];
    const li = document.createElement('li');
    li.textContent = nombre;
    li.setAttribute('tabindex', '0');
    listaAmigosEl.appendChild(li);
  }
}


function agregarAmigo() {
  const nombre = inputNombre.value.trim();

  if (!nombre) {
    alert("Por favor, inserte un nombre.");
    inputNombre.focus();
    return;
  }

  amigos.push(nombre);
  inputNombre.value = "";
  inputNombre.focus();

  
  renderLista();

  
  resultadoEl.innerHTML = "";
}

function sortearAmigo() {
  if (amigos.length === 0) {
    alert("No hay nombres para sortear. Añade al menos uno.");
    inputNombre.focus();
    return;
  }

  const indiceAleatorio = Math.floor(Math.random() * amigos.length);
  const ganador = amigos[indiceAleatorio];

  listaAmigosEl.style.display = "none";
  listaAmigosEl.innerHTML = ""; 

  resultadoEl.innerHTML = `<li aria-live="polite">★ ${ganador} ★</li>`;

  // Llevar foco al resultado para usuarios de teclado
  const primerResultado = resultadoEl.querySelector('li');
  if (primerResultado) primerResultado.focus();
}

/* resetVisual: muestra la lista otra vez y borra el resultado (no borra el array) */
function resetVisual() {
  resultadoEl.innerHTML = "";
  renderLista(); // esto volverá a mostrar la lista con los nombres actuales
  inputNombre.focus();
}

/* borrarTodo: vacía el array y limpia UI (útil si quieres empezar desde cero) */
function borrarTodo() {
  if (!confirm("¿Seguro que quieres borrar todos los nombres?")) return;
  amigos = [];
  resultadoEl.innerHTML = "";
  listaAmigosEl.innerHTML = "";
  listaAmigosEl.style.display = ""; // mostrar (queda vacía)
  inputNombre.focus();
}

/* Eventos y accesibilidad */
inputNombre.addEventListener('keyup', function (event) {
  if (event.key === 'Enter') agregarAmigo();
});

/* Exponer funciones globales para botones inline o para llamar desde HTML */
window.agregarAmigo = agregarAmigo;
window.sortearAmigo = sortearAmigo;
window.resetVisual = resetVisual;
window.borrarTodo = borrarTodo;

/* (Opcional) Atajo de teclado: 'Escape' resetea la vista (muestra lista) */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    // Escape muestra la lista de nuevo y limpia resultado
    resetVisual();
  }
});
