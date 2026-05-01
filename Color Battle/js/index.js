function mostrarMenu(idMenuAMostrar) {
    const menus = document.querySelectorAll('.caja-opciones > div');
    menus.forEach(menu => {
        menu.classList.add('oculto');
    });
    document.getElementById(idMenuAMostrar).classList.remove('oculto');
}

// Lógica para iniciar partida
function iniciarPartida(modo) {
    localStorage.setItem('modoJuego', modo);
    window.location.href = 'html/partida.html';
}

//Botones para llegar a partida
document.addEventListener('DOMContentLoaded', () => {

    //Se navega entre los botones del menú
    document.querySelector('.btn-jugar').addEventListener('click', (e) => {
        e.preventDefault();
        mostrarMenu('menu-secundario');
    });

    document.querySelector('.btn-ia').addEventListener('click', (e) => {
        e.preventDefault();
        mostrarMenu('menu-terciario');
    });

    document.querySelector('.btn-volver').addEventListener('click', (e) => {
        e.preventDefault();
        mostrarMenu('menu-principal');
    });

    document.querySelector('.btn-volver1').addEventListener('click', (e) => {
        e.preventDefault();
        mostrarMenu('menu-secundario');
    });

    //Aqui se inicia la partida
    document.querySelector('.btn-local').addEventListener('click', (e) => {
        e.preventDefault();
        iniciarPartida('1vs1');
    });

    document.querySelector('.btn-facil').addEventListener('click', (e) => {
        e.preventDefault();
        iniciarPartida('ia-facil');
    });

    document.querySelector('.btn-medio').addEventListener('click', (e) => {
        e.preventDefault();
        iniciarPartida('ia-medio');
    });

    document.querySelector('.btn-dificil').addEventListener('click', (e) => {
        e.preventDefault();
        iniciarPartida('ia-dificil');
    });
});

//Menú de ¿cómo jugar?
const btnAyuda = document.getElementById('btn-como-jugar');
const modal = document.getElementById('modal-ayuda');
const btnEntendido = document.getElementById('btn-entendido');

btnAyuda.addEventListener('click', () => {
    modal.classList.remove('oculto');
});

btnEntendido.addEventListener('click', () => {
    modal.classList.add('oculto');
});

