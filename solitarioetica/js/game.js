const almacenPreguntas = [
    //Primera Unidad Fundamentos de la Ética en las TIC
    {id: 1, unidad: "Primera Unidad", color:"#2980b9", pregunta:"¿Cuál es la función de los principios éticos para empleados y usuarios de TI?", respuesta:"Proponer normas y reglamentos que rijan una conducta ética en el área de tecnologías."},
    {id: 2, unidad: "Primera Unidad", color:"#2980b9", pregunta:"¿Qué analiza la ética en el desarrollo de software?", respuesta:"Los elementos que determinan el comportamiento ético durante la creación de software."},
    {id: 3, unidad: "Primera Unidad", color:"#2980b9", pregunta:"¿Cuáles son los cinco elementos éticos fundamentales en las TIC?", respuesta:"Privacidad, seguridad, responsabilidad, propiedad intelectual y acceso equitativo."},
    {id: 4, unidad: "Primera Unidad", color:"#2980b9", pregunta:"¿Cuáles son dilemas éticos en el uso de las TIC?", respuesta:"Ciberacoso, plagio, discriminación y desinformación."},
    {id: 5, unidad: "Primera Unidad", color:"#2980b9", pregunta:"¿Qué busca la toma de decisiones éticas relacionadas con las TIC?", respuesta:" Identificar y documentar los elementos que intervienen para tomar decisiones éticas responsables."},
    {id: 6, unidad: "Primera Unidad", color:"#2980b9", pregunta:"¿Cómo afecta la desinformación al entorno digital?", respuesta:"Difunde datos falsos y engañosos que alteran la confianza y el juicio social."},
    {id: 7, unidad: "Primera Unidad", color:"#2980b9", pregunta:"¿En qué consiste el plagio en tecnología?", respuesta:"En la apropiación no autorizada de contenido, ideas o código de terceros."},
    {id: 8, unidad: "Primera Unidad", color:"#2980b9", pregunta:"¿Cómo se relacionan políticas y procedimientos en el cumplimiento normativo?", respuesta:" Las políticas fijan las reglas legales y los procedimientos detallan su ejecución."},
    {id: 9, unidad: "Primera Unidad", color:"#2980b9", pregunta:"¿Qué diferencia a la moral de la ética?", respuesta:"La moral son las normas de un grupo social, la ética es la reflexión filosófica sobre su fundamento."},
    {id: 10, unidad: "Primera Unidad", color:"#2980b9", pregunta:"¿Por qué el ciberacoso es un dilema ético?", respuesta:"Porque vulnera la integridad y dignidad de las personas mediante medios digitales."},
    //Segunda Unidad Datos Personales y derecho de la propiedad 
    {id: 1, unidad: "Segunda Unidad", color:"#8e44ad", pregunta:"¿Cuál es el alcance del derecho a la información?", respuesta:"Buscar, recibir y difundir información libremente en diversos contextos legales."},
    {id: 2, unidad: "Segunda Unidad", color:"#8e44ad", pregunta:"¿Qué leyes destacan en el régimen jurídico de la información en México?", respuesta:" La Ley Federal del Derecho de Autor y la Ley de Propiedad Industrial."},
    {id: 3, unidad: "Segunda Unidad", color:"#8e44ad", pregunta:"¿Qué principios rigen la propiedad intelectual y derechos de autor en el ámbito digital?", respuesta:"Los fundamentos éticos aplicados a la propiedad industrial, licenciamiento y derechos de autor."},
    {id: 4, unidad: "Segunda Unidad", color:"#8e44ad", pregunta:"¿Qué tres pilares de la seguridad se buscan garantizar?", respuesta:"Confidencialidad, integridad y disponibilidad de la información."},
    {id: 5, unidad: "Segunda Unidad", color:"#8e44ad", pregunta:"¿Qué analiza el marco constitucional respecto al derecho a la información?", respuesta:"Las normas y leyes que generan jurisprudencia considerando su evolución constitucional."},
    {id: 6, unidad: "Segunda Unidad", color:"#8e44ad", pregunta:"¿Qué diferencia a la privacidad de la protección de datos?", respuesta:"La privacidad protege la vida íntima; la protección de datos otorga control legal sobre la información personal."},
    {id: 7, unidad: "Segunda Unidad", color:"#8e44ad", pregunta:"¿Por qué la revisión de código requiere sustento legal?", respuesta:"Para auditar sistemas respetando la propiedad intelectual y la privacidad."},
    {id: 8, unidad: "Segunda Unidad", color:"#8e44ad", pregunta:"¿Qué exige el derecho de petición de datos?", respuesta:" Que instituciones o empresas respondan formalmente a solicitudes de información."},
    {id: 9, unidad: "Segunda Unidad", color:"#8e44ad", pregunta:"¿Qué función cumple el licenciamiento de software?", respuesta:"Establecer los permisos y restricciones para usar o distribuir un programa."},
    {id: 10, unidad: "Segunda Unidad", color:"#8e44ad", pregunta:"¿Qué aporta la jurisprudencia constitucional al derecho a la información?", respuesta:"Criterios legales para aplicar normas ante nuevos contextos digitales."},
    //Tercera Unidad Delitos Informáticos 
    {id: 1, unidad: "Tercera Unidad", color:"#d35400", pregunta:"¿En qué consisten los daños informáticos?", respuesta:" En alterar, borrar o destruir datos y sistemas de forma no autorizada."},
    {id: 2, unidad: "Tercera Unidad", color:"#d35400", pregunta:"¿Qué conductas se analizan en los delitos contra el patrimonio?", respuesta:"Estafas, defraudaciones y daños realizados por medios informáticos."},
    {id: 3, unidad: "Tercera Unidad", color:"#d35400", pregunta:"¿Cuál es el fin de las medidas de prevención?", respuesta:"Aplicar controles técnicos y legales para impedir delitos informáticos."},
    {id: 4, unidad: "Tercera Unidad", color:"#d35400", pregunta:"¿Qué constituye una defraudación informática?", respuesta:"Obtener un beneficio económico indebido mediante la manipulación de datos."},
    {id: 5, unidad: "Tercera Unidad", color:"#d35400", pregunta:"¿Cómo se vulnera la propiedad intelectual?", respuesta:"Copiando, distribuyendo o modificando software protegido sin autorización."},
    {id: 6, unidad: "Tercera Unidad", color:"#d35400", pregunta:"¿Qué es una estafa digital?", respuesta:"Es el engaño a usuarios digitales para apoderarse de sus bienes o credencialles."},
    {id: 7, unidad: "Tercera Unidad", color:"#d35400", pregunta:"¿Por qué importa la responsabilidad ambiental en TIC?", respuesta:"Por el impacto de la basura electrónica y el consumo energético tecnológico."},
    {id: 8, unidad: "Tercera Unidad", color:"#d35400", pregunta:"¿Cuál es el fin de las estrategias de cumplimiento?", respuesta:"Garantizar el ejercicio de derechos fundamentales en la era digital."},
    {id: 9, unidad: "Tercera Unidad", color:"#d35400", pregunta:"¿Qué es el cumplimiento normativo en TIC?", respuesta:"Son procesos para acatar las leyes y regulaciones del área tecnológica."},
    {id: 10, unidad: "Tercera Unidad", color:"#d35400", pregunta:"¿En qué ámbitos se deben implementar las estrategias de cumplimiento normativo?", respuesta:" En el ámbito legal y corporativo o empresarial."},
    //Cuarta Unidad Aplicaciones de la Ética y la Legislación en las TIC 
    {id: 1, unidad: "Cuarta Unidad", color:"#c53e6d", pregunta:"¿Cuáles son los tres desafíos éticos de la Inteligencia Artificial?", respuesta:"Sesgos algorítmicos, discriminación y privacidad."},
    {id: 2, unidad: "Cuarta Unidad", color:"#c53e6d", pregunta:"¿Qué esquemas de protección y licencias se estudian en el ámbito digital?", respuesta:"Marcas, patentes, copyright, copyleft y licencias de software."},
    {id: 3, unidad: "Cuarta Unidad", color:"#c53e6d", pregunta:"¿En qué difieren copyright y copyleft?", respuesta:"Copyright reserva todos los derechos; copyleft permite la libre distribución y modificación."},
    {id: 4, unidad: "Cuarta Unidad", color:"#c53e6d", pregunta:"¿Qué protegen las marcas y patentes en TIC?", respuesta:" La identidad comercial y las invenciones tecnológicas novedosas."},
    {id: 5, unidad: "Cuarta Unidad", color:"#c53e6d", pregunta:"¿Qué es el sesgo algorítmico en Inteligencia Artificial?", respuesta:"Un error o desviación del modelo que genera resultados injustos o prejuiciosos."},
    {id: 6, unidad: "Cuarta Unidad", color:"#c53e6d", pregunta:"¿Qué exige la privacidad en los modelos de IA?", respuesta:"Evita el uso no autorizado de datos personales en el entrenamiento algorítmico."},
    {id: 7, unidad: "Cuarta Unidad", color:"#c53e6d", pregunta:"¿Para qué sirven las licencias de software en comercio electrónico?", respuesta:"Para fijar los términos legales y garantías del producto digital adquirido."},
    {id: 8, unidad: "Cuarta Unidad", color:"#c53e6d", pregunta:"¿Qué garantiza la ley de comercio electrónico al consumidor?", respuesta:"Transacciones transparentes y protección de datos financieros."},
    {id: 9, unidad: "Cuarta Unidad", color:"#c53e6d", pregunta:"¿Cómo interviene la ética en la gestión de proyectos tecnológicos?", respuesta:"Guiando el desarrollo de proyectos para incorporar elementos éticos."},
    {id: 10, unidad: "Cuarta Unidad", color:"#c53e6d", pregunta:"¿Qué papel juega el copyleft dentro de la informática?", respuesta:"Funciona como un modelo de licenciamiento y regulación de derechos de autor."},
];


const CONFIG_NIVELES = {
    facil: {
        preguntasPorUnidad: 4,
        numColumnas: 4,
        tiempoSegundos: null,
        maxErrores: null
    },
    medio: {
        preguntasPorUnidad: 7,
        numColumnas: 5,
        tiempoSegundos: null,
        maxErrores: null
    },
    dificil: {
        preguntasPorUnidad: 10,
        numColumnas: 6,
        tiempoSegundos: 180, 
        maxErrores: 5
    }
};

function filtrarUnidad(datos, maxporUnidad = 10) {
    const copiaMezclada = [...datos];
    barajar(copiaMezclada);

    const conteo = {};
    return copiaMezclada.filter(item => {
        conteo[item.unidad] = (conteo[item.unidad] || 0) + 1;
        return conteo[item.unidad] <= maxporUnidad;
    });
}

let mazo = [];
let descarto = [];
let columnas = [];
let cartaseleccionada = null;
let parResuelto = 0;
let totalPares = 0;

let erroresCometidos = 0;
let tiempoRestante = 0;
let intervaloTimer = null;
let juegoActivo = true;
let nivelActual = "facil";

const tableauEl = document.getElementById("tableau-container");
const foundationsEl = document.getElementById("foundations-container");
const stockPileEl = document.getElementById("stock-pile");
const wastePileEl = document.getElementById("waste-pile");
const stockCountEl = document.getElementById("stock-count");
const scoreEl = document.getElementById("score");
const totalPairsEl = document.getElementById("total-pairs");

const difficultySelect = document.getElementById("difficulty-select");
const timerBox = document.getElementById("timer-box");
const timerEl = document.getElementById("timer");
const livesBox = document.getElementById("lives-box");
const errorsEl = document.getElementById("errors");

function iniciargame() {
    clearInterval(intervaloTimer);
    nivelActual = difficultySelect ? difficultySelect.value : "facil";
    const config = CONFIG_NIVELES[nivelActual] || CONFIG_NIVELES.facil;

    const preguntasValidas = filtrarUnidad(almacenPreguntas, config.preguntasPorUnidad);
    totalPares = preguntasValidas.length;
    parResuelto = 0;
    erroresCometidos = 0;
    cartaseleccionada = null;
    descarto = [];
    juegoActivo = true;

    columnas = Array.from({ length: config.numColumnas }, () => []);
    tableauEl.style.gridTemplateColumns = `repeat(${config.numColumnas}, 1fr)`;

    scoreEl.textContent = parResuelto;
    totalPairsEl.textContent = totalPares;

    configurarReglasNivel(config);

    mazo = [];
    preguntasValidas.forEach(item => {
        mazo.push({
            pairId: item.id,
            unidad: item.unidad,
            color: item.color,
            tipo: "PREGUNTA",
            texto: item.pregunta,
            bocaArriba: false
        });
        mazo.push({
            pairId: item.id,
            unidad: item.unidad,
            color: item.color,
            tipo: "RESPUESTA",
            texto: item.respuesta,
            bocaArriba: false
        });
    });

    barajar(mazo);
    crearpilasUnidad(preguntasValidas);
    repartirtablero(config.numColumnas);
    renderizarTodo();
}

function configurarReglasNivel(config) {
    if (timerBox && config.tiempoSegundos) {
        timerBox.classList.remove("hidden");
        tiempoRestante = config.tiempoSegundos;
        actualizarTextoTimer();

        intervaloTimer = setInterval(() => {
            if (!juegoActivo) return;
            tiempoRestante--;
            actualizarTextoTimer();

            if (tiempoRestante <= 0) {
                finalizarPartida(false, "¡Se acabó el tiempo! Inténtalo de nuevo.");
            }
        }, 1000);
    } else if (timerBox) {
        timerBox.classList.add("hidden");
    }

    if (livesBox && config.maxErrores) {
        livesBox.classList.remove("hidden");
        errorsEl.textContent = erroresCometidos;
    } else if (livesBox) {
        livesBox.classList.add("hidden");
    }
}

function actualizarTextoTimer() {
    const minutos = String(Math.floor(tiempoRestante / 60)).padStart(2, "0");
    const segundos = String(tiempoRestante % 60).padStart(2, "0");
    timerEl.textContent = `${minutos}:${segundos}`;
    timerEl.classList.toggle("danger-text", tiempoRestante <= 20);
}

function barajar(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function crearpilasUnidad(preguntas) {
    foundationsEl.innerHTML = "";
    const UnidadUnica = [...new Map(preguntas.map(item => [item.unidad, item])).values()]
        .sort((a, b) => a.unidad.localeCompare(b.unidad));

    UnidadUnica.forEach(u => {
        const slot = document.createElement("div");
        slot.className = "card-slot foundation-slot";
        slot.id = `foundation-${u.unidad.replace(/\s+/g, "-")}`;
        slot.style.borderColor = u.color;
        slot.innerHTML = `
            <div class="foundation-header">
                <strong style="color:${u.color}; background:#fff; padding:3px 8px; border-radius:8px; font-size:0.8rem;">${u.unidad}</strong>
                <span class="pair-count" style="font-weight:bold; font-size:0.85rem;">0 pares</span>
            </div>
            <div class="resolved-cards-stack"></div>
        `;
        slot.dataset.count = 0;
        foundationsEl.appendChild(slot);
    });
}

function repartirtablero(numColumnas) {
    for (let col = 0; col < numColumnas; col++) {
        for (let fila = 0; fila <= col; fila++) {
            if (mazo.length > 0) {
                const carta = mazo.pop();
                if (fila === col) carta.bocaArriba = true;
                columnas[col].push(carta);
            }
        }
    }
}

function renderizarTodo() {
    renderizarColumnas();
    renderizarMazoyDescarto();
}

function renderizarColumnas() {
    tableauEl.innerHTML = "";

    columnas.forEach((columna, colIndex) => {
        const colDiv = document.createElement("div");
        colDiv.className = "column";

        columna.forEach((carta, cardIndex) => {
            if (cardIndex === columna.length - 1) {
                carta.bocaArriba = true;
            }

            const cardEl = crearElementoCarta(carta, "columna", colIndex, cardIndex);
            cardEl.style.top = `${cardIndex * 35}px`;
            cardEl.style.zIndex = cardIndex + 1;
            colDiv.appendChild(cardEl);
        });

        tableauEl.appendChild(colDiv);
    });
}

function renderizarMazoyDescarto() {
    stockCountEl.textContent = mazo.length;
    wastePileEl.innerHTML = "";

    if (descarto.length > 0) {
        const cartaTope = descarto[descarto.length - 1];
        cartaTope.bocaArriba = true;
        const cardEl = crearElementoCarta(cartaTope, "descarte", null, descarto.length - 1);
        wastePileEl.appendChild(cardEl);
    }
}

function crearElementoCarta(carta, origen, colIndex, cardIndex) {
    const div = document.createElement("div");
    div.className = `card ${carta.bocaArriba ? "" : "face-down"}`;

    if (carta.bocaArriba) {
        div.style.border = `3px solid ${carta.color}`;
    }

    if (cartaseleccionada && cartaseleccionada.carta === carta) {
        div.classList.add("selected");
    }

    div.innerHTML = `
    <div class="card-header" style="background-color: ${carta.color}">${carta.unidad}</div>
    <div class="card-body">${carta.texto}</div>
    <div class="card-footer">${carta.tipo}</div> `;

    if (carta.bocaArriba && juegoActivo) {
        div.addEventListener("click", () => manejarClick(carta, origen, colIndex, cardIndex, div));
    }
    return div;
}

function manejarClick(carta, origen, colIndex, cardIndex, elementDOM) {
    if (!juegoActivo) return;

    if (!cartaseleccionada) {
        cartaseleccionada = { carta, origen, colIndex, cardIndex, elementDOM };
        renderizarTodo();
        return;
    }

    if (cartaseleccionada.carta === carta) {
        cartaseleccionada = null;
        renderizarTodo();
        return;
    }

    const esPar = cartaseleccionada.carta.pairId === carta.pairId && cartaseleccionada.carta.tipo !== carta.tipo;

    if (esPar) {
        procesoAcierto(cartaseleccionada, { carta, origen, colIndex, cardIndex });
    } else {
        procesoError(elementDOM);
    }
}

function actualizarPilaUnidad(sel1, sel2) {
    const cartaBase = sel1.carta;
    const foundationId = `foundation-${cartaBase.unidad.replace(/\s+/g, "-")}`;
    const slot = document.getElementById(foundationId);
    if (!slot) return;

    const nuevoConteo = parseInt(slot.dataset.count || "0", 10) + 1;
    slot.dataset.count = nuevoConteo;

    const countEl = slot.querySelector(".pair-count");
    if (countEl) {
        countEl.textContent = `${nuevoConteo} ${nuevoConteo === 1 ? "par" : "pares"}`;
    }

    const cartaPregunta = sel1.carta.tipo === "PREGUNTA" ? sel1.carta : sel2.carta;

    let resolvedStack = slot.querySelector(".resolved-cards-stack");
    if (!resolvedStack) {
        resolvedStack = document.createElement("div");
        resolvedStack.className = "resolved-cards-stack";
        slot.appendChild(resolvedStack);
    }

    const miniCard = document.createElement("div");
    miniCard.className = "card resolved-card";
    miniCard.style.border = `3px solid ${cartaBase.color}`;
    miniCard.style.zIndex = 10 + nuevoConteo;
    miniCard.style.top = `${Math.min((nuevoConteo - 1) * 3, 12)}px`;

    miniCard.innerHTML = `
        <div class="resolved-top-row">
            <span class="resolved-num" style="color:${cartaBase.color};">#${nuevoConteo}</span>
            <span class="resolved-badge" style="background-color:${cartaBase.color};">${cartaBase.unidad}</span>
        </div>
        <div class="resolved-question-center">${cartaPregunta.texto}</div>
        <div class="card-footer">PAR LISTO</div>
    `;

    resolvedStack.appendChild(miniCard);
}

function procesoAcierto(sel1, sel2) {
    removeCarta(sel1);
    removeCarta(sel2);

    actualizarPilaUnidad(sel1, sel2);

    parResuelto++;
    scoreEl.textContent = parResuelto;
    cartaseleccionada = null;
    renderizarTodo();

    if (parResuelto === totalPares) {
        finalizarPartida(true, `¡Felicitaciones! Completaste correctamente todas las unidades en el nivel ${nivelActual.toUpperCase()}.`);
    }
}

function procesoError(elementDOM) {
    elementDOM.classList.add("error");
    const config = CONFIG_NIVELES[nivelActual] || CONFIG_NIVELES.facil;

    if (config.maxErrores) {
        erroresCometidos++;
        if (errorsEl) errorsEl.textContent = erroresCometidos;

        if (erroresCometidos >= config.maxErrores) {
            setTimeout(() => {
                finalizarPartida(false, "Alcanzaste el límite de 5 errores en el nivel Difícil.");
            }, 300);
            return;
        }
    }

    setTimeout(() => {
        cartaseleccionada = null;
        renderizarTodo();
    }, 350);
}

function finalizarPartida(victoria, mensaje) {
    juegoActivo = false;
    clearInterval(intervaloTimer);
    setTimeout(() => alert(mensaje), 200);
}

function removeCarta(seleccion) {
    if (seleccion.origen === "columna") {
        columnas[seleccion.colIndex].splice(seleccion.cardIndex, 1);
    } else if (seleccion.origen === "descarte") {
        descarto.pop();
    }
}

stockPileEl.addEventListener("click", () => {
    if (!juegoActivo) return;
    cartaseleccionada = null;
    if (mazo.length > 0) {
        descarto.push(mazo.pop());
    } else if (descarto.length > 0) {
        mazo = descarto.reverse();
        mazo.forEach(c => (c.bocaArriba = false));
        descarto = [];
    }
    renderizarTodo();
});

if (difficultySelect) {
    difficultySelect.addEventListener("change", iniciargame);
}
document.getElementById("btn-restart").addEventListener("click", iniciargame);

iniciargame();