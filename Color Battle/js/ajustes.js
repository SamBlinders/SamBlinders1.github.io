//Lógica de los ajustes 
const panelAjustes = document.getElementById('panel-ajustes');
const btnAbrir = document.getElementById('btn-abrir');
const btnCerrar = document.getElementById('btn-cerrar-ajustes');

//Evento para ABRIR
btnAbrir.addEventListener('click', function () {
    panelAjustes.classList.add('abierto');
});

//Evento para CERRAR
btnCerrar.addEventListener('click', function () {
    panelAjustes.classList.remove('abierto');
});

//Obtener dimensiones sobre el tablero
function obtenerDimensiones() {
    const tamanoGuardado = localStorage.getItem('tamanoTablero');
    
    // Si hay uno, lo convertimos a número. Si no, devolvemos 8 por defecto.
    if (tamanoGuardado) {
        return parseInt(tamanoGuardado);
    } else {
        return 8;
    }
}

//Ocultar ajustes
function cerrarMenuAjustes() {
    const panelAjustes = document.getElementById('panel-ajustes');
    if (panelAjustes) {
        panelAjustes.style.display = 'none';
    }
}

//Ajustes
function guardarAjustes() {
    const inputP1 = document.getElementById('input-nombre-p1');
    const inputP2 = document.getElementById('input-nombre-p2');
    const inputColorP1 = document.getElementById('color-jugador');
    const inputColorP2 = document.getElementById('color-rival');

    if (inputP1) {
        localStorage.setItem('nombreP1', inputP1.value || "Jugador 1");
    }
    if (inputP2) {
        localStorage.setItem('nombreP2', inputP2.value || "Rival");
    }
    if (inputColorP1) { 
        localStorage.setItem('colorP1', inputColorP1.value);
    }
    if (inputColorP2) {
        localStorage.setItem('colorP2', inputColorP2.value);
    }

    const checkMusica = document.getElementById('check-musica');
    const volFX = document.getElementById('volumen-fx');
    if (checkMusica) {
        localStorage.setItem('musica', checkMusica.checked);
    }

    if (volFX) {
        localStorage.setItem('volumenFX', volFX.value);
    }

    const modoSeleccionado = document.querySelector('input[name="modo-juego"]:checked');
    if (modoSeleccionado) {
        if (modoSeleccionado.value === "ia") {
            const dificultad = document.getElementById('nivel-ia');
            if (dificultad) localStorage.setItem('modoJuego', dificultad.value);
        } else {
            localStorage.setItem('modoJuego', modoSeleccionado.value);
        }
    }

    const inputTamano = document.getElementById('tamano-tablero');
    if (inputTamano) {
        localStorage.setItem('tamanoTablero', inputTamano.value);
    }

    const tablero = document.getElementById('tablero-juego');

    if (tablero) {
        inicioPartida(); 
        
        // Cerramos el menú
        if (typeof cerrarMenuAjustes === 'function') cerrarMenuAjustes();
        if (typeof cerrarYResetear === 'function') cerrarYResetear();
    } else {
        window.location.href = "partida.html"; 
    }
}


document.addEventListener('DOMContentLoaded', () => {
    console.log("¡El archivo ajustes.js se ha cargado correctamente!");

    const panelAjustes = document.getElementById('panel-ajustes');
    const btnAbrir = document.getElementById('btn-abrir');
    const btnCerrar = document.getElementById('btn-cerrar-ajustes');
    const botonGuardar = document.getElementById('btn-guardar-opcion');

    const altavozMusica = document.getElementById('audio-musica');
    const controlVolMusica = document.getElementById('volumen-musica');
    const checkMusica = document.getElementById('check-musica');

    const radioIA = document.getElementById('modo-ia');
    const radio1vs1 = document.getElementById('modo-1vs1');
    const panelJugador2 = document.querySelector('.opcion-dos');
    const selectorDificultad = document.getElementById('nivel-ia');

    const btnNuevaPartida = document.getElementById('btn-nueva-partida');
    const divDificultad = document.querySelector('.opcion-dificultad');
    const divDimensiones = document.querySelector('.opcion-dimensiones');
    const radiosModo = document.querySelectorAll('input[name="modo-juego"]');


    const refrescarVisibilidad = () => {
        if (radioIA && panelJugador2 && selectorDificultad) {
            if (radioIA.checked) {
                panelJugador2.style.display = 'none';
                selectorDificultad.style.display = 'inline-block';
            } else {
                panelJugador2.style.display = 'block';
                selectorDificultad.style.display = 'none';
            }
        }
    };

    if (radioIA && radio1vs1) {
        radioIA.addEventListener('change', refrescarVisibilidad);
        radio1vs1.addEventListener('change', refrescarVisibilidad);

        // Actualizar al llegar del menú inicial
        const modoGuardado = localStorage.getItem('modoJuego');
        if (modoGuardado && modoGuardado.includes('ia')) {
            radioIA.checked = true;
        }
        
        refrescarVisibilidad();
    }

    //Cerrar y Resetear el Menú
    function cerrarYResetear() {
        if (panelAjustes) {
            panelAjustes.style.display = 'none';
        }
        if (btnNuevaPartida) {
            btnNuevaPartida.style.display = 'block';
        }    
        if (divDificultad) {
            divDificultad.style.display = 'none';
        }
        if (divDimensiones) { 
            divDimensiones.style.display = 'none';
        }
    }

    //Abrir ajustes
    if (btnAbrir) {
        btnAbrir.addEventListener('click', () => {
            document.getElementById('panel-ajustes').style.display = 'block';
            refrescarVisibilidad();
        });
    }

    //Cerrar ajustes
    if (btnCerrar) {
        btnCerrar.addEventListener('click', cerrarMenuAjustes);
    }

    //Guardar ajustes
    if (botonGuardar) {
        botonGuardar.addEventListener('click', () => {
            if (typeof guardarAjustes === 'function') {
                guardarAjustes();
                cerrarYResetear();
            } 
        });
    }

    // Cambiar volumen
    if (controlVolMusica && altavozMusica) {
        controlVolMusica.addEventListener('input', (evento) => {
            altavozMusica.volume = evento.target.value / 100;
        });
    }

    // Encender o apagar volumen
    if (checkMusica && altavozMusica) {
        checkMusica.addEventListener('change', (evento) => {
            if (evento.target.checked) {
                altavozMusica.play();
            } else {
                altavozMusica.pause();
            }
        });
    }

    //Cambios modo de juego
    if (radioIA && radio1vs1 && panelJugador2 && selectorDificultad) {

        radioIA.addEventListener('change', () => {
            panelJugador2.style.display = 'none';
            document.getElementById('nivel-ia').style.display = 'inline-block';
        });

        radio1vs1.addEventListener('change', () => {
            panelJugador2.style.display = 'block';
            document.getElementById('nivel-ia').style.display = 'none'; // 
        });

    }

    //Nueva Partida
   if (btnNuevaPartida && divDificultad) {
        btnNuevaPartida.addEventListener('click', () => {
            divDificultad.style.display = 'block';
            btnNuevaPartida.style.display = 'none';
        });
    }

    if (radiosModo.length > 0 && divDimensiones) {
        radiosModo.forEach(radio => {
            radio.addEventListener('change', () => {
                divDimensiones.style.display = 'block';
            });
        });
    }
});



