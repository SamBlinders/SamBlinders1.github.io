//Generar partida
function generarTablero(tamano) {

    const tablero = document.getElementById('tablero-juego');
    tablero.innerHTML = "";

    //Usamos Grid para crear el tablero;
    tablero.style.display = "grid";
    tablero.style.gridTemplateColumns = `repeat(${tamano}, 1fr)`;
    tablero.style.gridTemplateRows = `repeat(${tamano}, 1fr)`;

    for (let fila = 0; fila < tamano; fila++) {
        for (let col = 0; col < tamano; col++) {
            const nuevaCasilla = document.createElement('div');
            nuevaCasilla.classList.add('casilla');

            nuevaCasilla.dataset.fila = fila;
            nuevaCasilla.dataset.columna = col;

            tablero.append(nuevaCasilla);
        }
    }

    tablero.addEventListener('click', clicEnCasilla);
}

//Inicio partida 
let turnoActual;

let colorP1, colorP2;

let nombres = {
    jugador: "Jugador 1",
    maquina: "Máquina"
};

function inicioPartida() {

    const modoActual = localStorage.getItem('modoJuego') || '1vs1';

    let nombreGuardadoP1 = localStorage.getItem('nombreP1');
    let nombreGuardadoP2 = localStorage.getItem('nombreP2');

    if (modoActual == '1vs1') {
        nombres.jugador = nombreGuardadoP1 || "Jugador 1";
        nombres.maquina = nombreGuardadoP2 || "Jugador 2";
    } else if (modoActual.includes("ia")) {
        nombres.jugador = nombreGuardadoP1 || "Tú"
        nombres.maquina = nombreGuardadoP2 || "IA (" + modoActual + ")";
    }

    colorP1 = localStorage.getItem('colorP1') || 'blue';
    colorP2 = localStorage.getItem('colorP2') || 'red';

    turnoActual = Math.random() < 0.5 ? "jugador" : "maquina";

    actualizarInterfaz();

    const tamanio = obtenerDimensiones();
    generarTablero(tamanio);

    if (turnoActual === "maquina" && modoActual.includes("ia")) {
        setTimeout(logicaIA, 1000);
    }

}

document.addEventListener('DOMContentLoaded', () => {
    inicioPartida();
});

//Cambia el nombre de la persona/máquina dependiendo del turno actual.
function actualizarInterfaz() {
    //Actualizar el turno
    const spanNombre = document.getElementById('nombre-en-pantalla');
    spanNombre.innerText = nombres[turnoActual];
    spanNombre.style.color = (turnoActual === "jugador") ? colorP1 : colorP2;

    //Actualizar el color de casillas
    const casillasP1 = document.querySelectorAll('.casilla[data-jugador = "jugador"]');
    const casillasP2 = document.querySelectorAll('.casilla[data-jugador = "maquina"]');

    casillasP1.forEach(casilla => {
        casilla.style.backgroundColor = colorP1;
    });

    casillasP2.forEach(casilla => {
        casilla.style.backgroundColor = colorP2;
    });

    //Actualizar marcador
    document.getElementById('puntos-p1').innerText = casillasP1.length;
    document.getElementById('puntos-p2').innerText = casillasP2.length;

    //Actualizar nombres marcador
    const etiquetaNombreP1 = document.getElementById('label-p1');
    const etiquetaNombreP2 = document.getElementById('label-p2');

    if (etiquetaNombreP1 && etiquetaNombreP2) {
        etiquetaNombreP1.innerText = nombres.jugador;
        etiquetaNombreP2.innerText = nombres.maquina;
    }

}


//Juega con el turno actual y es donde hace que cambie la interfaz.
function finalizarTurno() {

    turnoActual = (turnoActual === "jugador") ? "maquina" : "jugador";

    actualizarInterfaz();

    if (turnoActual === "maquina") {
        setTimeout(logicaIA, 1000);
    }
}

//Vemos si quedan huecos o hay movimiento que hacer para ver si la partida finaliza.
function comprobarFinPartida() {
    const movimientos = obtenerMovimientosValidos();

    const casillasVacias = document.querySelectorAll('.casilla:not([data-jugador])').length;

    if (casillasVacias === 0 || movimientos.length === 0) {
        const puntosP1 = parseInt(document.getElementById('puntos-p1').innerText);
        const puntosP2 = parseInt(document.getElementById('puntos-p2').innerText);
        
        let ganador;
        if (puntosP1 > puntosP2) {
            ganador = nombres.jugador;
        } else if (puntosP2 > puntosP1) {
            ganador = nombres.maquina;
        } else {
            ganador = "¡Empate!";
        }

        mostrarPantallaFinal(ganador);
    }
}

function mostrarPantallaFinal(nombreGanador) {
    const modal = document.getElementById('pantalla-final');
    const textoGanador = document.getElementById('nombre-ganador');
    
    if (textoGanador) {
        textoGanador.innerText = nombreGanador;
    }
    
    if (modal) {
        modal.classList.remove('oculto'); 
    }
}

//Reiniciar partida
function reiniciarJuego() {
    const modal = document.getElementById('pantalla-final');
    if (modal) {
        modal.classList.add('oculto');
    }

    const tablero = document.getElementById('tablero-juego');
    tablero.innerHTML = ""; 

    inicioPartida();
}

//¿Qué casilla se ha pulsado?
function clicEnCasilla(evento) {

    const casillaTocada = evento.target;
    const modoJuego = localStorage.getItem('modoJuego') || '1vs1';


    if (turnoActual === "maquina" && modoJuego.includes('ia')) {
        return;
    }

    if (casillaTocada.dataset.jugador !== undefined) {
        return;
    }

    ejecutarMovimiento(casillaTocada);
}

//Se produzca el fx cuando clicEnCasilla
function reproducirFX() {
    const altavozFX = document.getElementById('audio-fx-clic');
    const checkFX = document.getElementById('check-fx');
    const controlVolFX = document.getElementById('volumen-fx');

    if (checkFX && checkFX.checked && altavozFX) {
        altavozFX.volume = controlVolFX.value / 100;
        altavozFX.currentTime = 0;
        altavozFX.play();
    }

    const promesaAudio = altavozFX.play();

    if (promesaAudio !== undefined) {
        promesaAudio.catch(error => {
            // El navegador bloqueó el audio, no pasa nada, no mostramos error feo
            console.log("Audio en espera de interacción del usuario.");
        });
    }
}

//Hacer que se produzca un movimiento
function ejecutarMovimiento(casilla) {

    const colorPintar = (turnoActual === "jugador") ? colorP1 : colorP2;
    const turnoRival = (turnoActual === "jugador") ? "maquina" : "jugador";

    const fila = parseInt(casilla.dataset.fila);
    const col = parseInt(casilla.dataset.columna);

    casilla.style.backgroundColor = colorPintar;
    casilla.dataset.jugador = turnoActual;

    reproducirFX();

    capturarCasillas(fila, col, turnoActual, colorPintar, turnoRival);
    finalizarTurno();
    comprobarFinPartida();
}


//Funciones que se utilizan para robaar casillas al rival(En todas direcciones y diagonalmente)
function obtenerCasilla(fila, columna) {
    return document.querySelector(`.casilla[data-fila = '${fila}'][data-columna = '${columna}']`);
}

function capturarCasillas(filaOrigen, colOrigen, turnoActual, miColor, turnoRival) {
    const direcciones = [
        [-1, 0], [1, 0], [0, -1], [0, 1],   // Arriba, Abajo, Izquierda, Derecha
        [-1, -1], [-1, 1], [1, -1], [1, 1]    // Las 4 diagonales
    ];

    for (let i = 0; i < direcciones.length; i++) {

        let dirFila = direcciones[i][0];
        let dirCol = direcciones[i][1];

        let filaVecino = parseInt(filaOrigen) + dirFila;
        let colVecino = parseInt(colOrigen) + dirCol;

        let casillaVecina = obtenerCasilla(filaVecino, colVecino);
        let casillasAtrapadas = [];

        while (casillaVecina && casillaVecina.dataset.jugador === turnoRival) {
            casillasAtrapadas.push(casillaVecina);

            filaVecino = filaVecino + dirFila;
            colVecino = colVecino + dirCol;
            casillaVecina = obtenerCasilla(filaVecino, colVecino);
        }

        if (casillasAtrapadas.length !== 0 && casillaVecina && casillaVecina.dataset.jugador === turnoActual) {

            for (let j = 0; j < casillasAtrapadas.length; j++) {
                let casillaParaPintar = casillasAtrapadas[j];
                casillaParaPintar.style.backgroundColor = miColor;
                casillaParaPintar.dataset.jugador = turnoActual;
            }
        }
    }
}


//Dificultades de la IA
function logicaIA() {
    const modoActual = localStorage.getItem('modoJuego');

    if (modoActual === 'ia-facil') {
        hacerMovimientoAleatorio();
    } else if (modoActual === 'ia-medio') {
        hacerMovimientoMedio();
    }
    else if (modoActual === 'ia-dificil') {
        hacerMovimientoInteligente();
    }
}

//Lógica de la IA
function simularCaptura(fila, col, turnoActual, miColor, turnoRival, debePintar) {

    const direcciones = [
        [-1, 0], [1, 0], [0, -1], [0, 1],   // Arriba, Abajo, Izquierda, Derecha
        [-1, -1], [-1, 1], [1, -1], [1, 1]    // Las 4 diagonales
    ];

    let totalCapturadas = 0;

    for (let i = 0; i < direcciones.length; i++) {

        let dirFila = direcciones[i][0];
        let dirCol = direcciones[i][1];

        let filaVecino = parseInt(fila) + dirFila;
        let colVecino = parseInt(col) + dirCol;

        let casillaVecina = obtenerCasilla(filaVecino, colVecino);
        let casillasAtrapadas = [];

        while (casillaVecina && casillaVecina.dataset.jugador === turnoRival) {
            casillasAtrapadas.push(casillaVecina);

            filaVecino = filaVecino + dirFila;
            colVecino = colVecino + dirCol;
            casillaVecina = obtenerCasilla(filaVecino, colVecino);
        }

        if (casillasAtrapadas.length !== 0 && casillaVecina && casillaVecina.dataset.jugador === turnoActual) {

            totalCapturadas += casillasAtrapadas.length;

            if (debePintar) {
                for (let j = 0; j < casillasAtrapadas.length; j++) {
                    casillasAtrapadas[j].style.backgroundColor = miColor;
                    casillasAtrapadas[j].dataset.jugador = turnoActual;
                }
            }
        }
    }

    return totalCapturadas
}

//Según esto la IA ve que movimiento puede realizar(Las casillas vacías)
function obtenerMovimientosValidos() {
    const casillas = document.querySelectorAll('.casilla');
    let movimientos = [];
    let movimientosRespaldo = [];

    casillas.forEach(casilla => {
        if (!casilla.dataset.jugador) {
            const fila = parseInt(casilla.dataset.fila);
            const col = parseInt(casilla.dataset.columna);

            const capturables = simularCaptura(fila, col, "maquina", colorP2, "jugador", false);

            // Si captura al menos 1, es un movimiento válido
            if (capturables > 0) {
                movimientos.push({ casilla: casilla, score: capturables });
            } else {
                movimientosRespaldo.push({ casilla: casilla, score: 0 });
            }
        }
    });

    if (movimientos.length > 0) {
        return movimientos;
    } else {
        return movimientosRespaldo;
    }
}

// IA Fácil: No entiende de lógica simplemente va de forma aleatoria
function hacerMovimientoAleatorio() {
    const movimientos = obtenerMovimientosValidos();
    if (movimientos.length > 0) {
        const indiceAzar = Math.floor(Math.random() * movimientos.length);
        ejecutarMovimiento(movimientos[indiceAzar].casilla);
    }
}

// IA Media: Se limita entre las dos mejores
function hacerMovimientoMedio() {
    const movimientos = obtenerMovimientosValidos();
    if (movimientos.length > 0) {
        // Ordenamos de mayor a menor puntuación
        movimientos.sort((a, b) => b.score - a.score);

        const opciones = Math.min(2, movimientos.length);
        const indiceElegido = Math.floor(Math.random() * opciones);

        ejecutarMovimiento(movimientos[indiceElegido].casilla);
    }
}

// IA Difícil: Encuentra la mejor jugada
function hacerMovimientoInteligente() {
    const movimientos = obtenerMovimientosValidos();
    if (movimientos.length > 0) {
        movimientos.sort((a, b) => b.score - a.score);
        ejecutarMovimiento(movimientos[0].casilla);
    }
}