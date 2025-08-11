
let amigos = [];

const campoNombre = document.getElementById('nombre-amigo');
const btnAdicionar = document.getElementById('btn-adicionar');
const btnSortear = document.getElementById('btn-sortear');

const elementoLista = document.getElementById('lista-amigos');
const elementoResultado = document.getElementById('resultado');

btnAdicionar.addEventListener('click', agregarAmigo);
btnSortear.addEventListener('click', sortearAmigo);

function agregarAmigo() {
    const nombre = campoNombre.value.trim();

    if (nombre === '') {
        alert("Por favor, inserta un nombre válido.");
        return;
    }
    
    amigos.push(nombre);
    campoNombre.value = '';
    actualizarLista();}

function actualizarLista() {
    elementoLista.innerHTML = ''; 

    if (amigos.length > 0) {
        let listaHTML = '<ul>';
        for (let i = 0; i < amigos.length; i++) {
            listaHTML += `<li>${amigos[i]}</li>`;
        }
        listaHTML += '</ul>';
        elementoLista.innerHTML = listaHTML;
    }
}


function sortearAmigo() {
    if (amigos.length === 0) {

        alert("No hay amigos en la lista para sortear. ¡Añade algunos primero!");
        return;

    }

    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSecreto = amigos[indiceAleatorio];

    elementoResultado.innerHTML = `¡El amigo secreto es: <strong>${amigoSecreto}</strong>!`;
}