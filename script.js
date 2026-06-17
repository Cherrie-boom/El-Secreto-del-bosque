let jugador = "";
let vidas = 3;
let nivel = 1;
let puntos = 0;
let companero = null;
let malo = null;
let juegoActivo = true;

const container = document.getElementById("gameContainer");

function playSound(type) {
    try {
        if (type === "correct") {
            const sound = document.getElementById("correctSound");
            if (sound) sound.play().catch(e => console.log("Error"));
        } else if (type === "wrong") {
            const sound = document.getElementById("wrongSound");
            if (sound) sound.play().catch(e => console.log("Error"));
        }
    } catch(e) {}
}

function mostrarEstado() {
    let corazones = "";
    for(let i = 0; i < vidas; i++) corazones += "❤️";
    for(let i = vidas; i < 3; i++) corazones += "🖤";
    
    return `
        <div class="status-bar">
            <div>🧙 ${jugador}</div>
            <div class="hearts">${corazones}</div>
            <div>⭐ Nivel ${nivel}/4</div>
            <div>✨ Puntos: ${puntos}</div>
            ${companero ? `<div>🐾 Compañero: ${companero.nombreMostrar}</div>` : ''}
        </div>
    `;
}

function mostrarBienvenida() {
    container.innerHTML = `
        <div class="welcome-screen">
            <h1>🌲 El Bosque de las Sombras 🌲</h1>
            <div class="scene-image">
                <img src="bosque.jpg" alt="Bosque Misterioso" onerror="this.style.display='none'; this.parentElement.innerHTML='🌲🏰🌲'">
            </div>
            <h2>✨ ¡Bienvenido, valiente viajero! ✨</h2>
            <p>¿Cuál es tu nombre, héroe?</p>
            <input type="text" id="nombreInput" placeholder="Escribe tu nombre..." maxlength="20">
            <br>
            <button id="btnComenzar">🌲 Comenzar Aventura 🌲</button>
        </div>
    `;
    
    document.getElementById("btnComenzar").onclick = iniciarJuego;
    const input = document.getElementById("nombreInput");
    if(input) input.onkeypress = (e) => { if(e.key === "Enter") iniciarJuego(); };
}

function iniciarJuego() {
    const nombreInput = document.getElementById("nombreInput");
    if (!nombreInput.value.trim()) {
        alert("✨ ¡Por favor, ingresa tu nombre para comenzar la aventura! ✨");
        return;
    }
    
    jugador = nombreInput.value.trim();
    vidas = 3;
    nivel = 1;
    puntos = 0;
    juegoActivo = true;
    companero = null;
    malo = Math.floor(Math.random() * 2);
    
    const bgMusic = document.getElementById("bgMusic");
    if (bgMusic) {
        bgMusic.volume = 0.3;
        bgMusic.play().catch(e => console.log("Música no disponible"));
    }
    
    mostrarNivel1();
}

function mostrarNivel1() {
    nivel = 1;
    const esZuriBueno = (malo !== 0);
    const esKiroBueno = (malo !== 1);
    
    container.innerHTML = `
        <div class="game-screen">
            <div class="scene-image">
                <img src="bosque.jpg" alt="Bosque Misterioso" onerror="this.style.display='none'; this.parentElement.innerHTML='🦊🐦🌲'">
            </div>
            ${mostrarEstado()}
            <div class="story-text">
                <p>🌟 ${jugador}, antes de entrar al bosque debes elegir un compañero sabiamente... 🌟</p>
                <p>⚠️ ¡Cuidado! Uno de ellos es un TRAIDOR que te llevará por mal camino ⚠️</p>
                <p>💡 <strong>Pista:</strong> El traidor cambia cada partida, ¡elige con cuidado!</p>
            </div>
            <div style="display: flex; gap: 20px; justify-content: center; flex-wrap: wrap;">
                <div class="companion-card" id="elegirZuri">
                    <img src="zuri.jpg" alt="Zuri el zorro" onerror="this.style.display='none'; this.parentElement.innerHTML='<span style=\"font-size:4em;\">🦊</span>'">
                    <h3>🦊 Zuri</h3>
                    <p>Zorro astuto y veloz</p>
                    <small>✦ Especialista en sigilo ✦</small>
                </div>
                <div class="companion-card" id="elegirKiro">
                    <img src="kiro.jpg" alt="Kiro el ave" onerror="this.style.display='none'; this.parentElement.innerHTML='<span style=\"font-size:4em;\">🐦</span>'">
                    <h3>🐦 Kiro</h3>
                    <p>Ave misteriosa y sabia</p>
                    <small>✦ Conoce los secretos del bosque ✦</small>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById("elegirZuri").onclick = () => seleccionarCompanero("Zuri", esZuriBueno);
    document.getElementById("elegirKiro").onclick = () => seleccionarCompanero("Kiro", esKiroBueno);
}

function seleccionarCompanero(nombre, esBueno) {
    companero = {
        nombre: nombre,
        esBueno: esBueno,
        nombreMostrar: nombre === 'Zuri' ? '🦊 Zuri' : '🐦 Kiro'
    };
    
    let historia = "";
    if (esBueno) {
        playSound("correct");
        puntos += 20;
        historia = `✨ ¡Excelente elección, ${jugador}! ✨<br><br>
        ${companero.nombreMostrar} resulta ser un compañero LEAL. 
        Sus ojos brillan con sinceridad mientras te guía por el sendero correcto.<br><br>
        ➕ Ganas +20 puntos por tu sabia decisión.`;
    } else {
        playSound("wrong");
        puntos = Math.max(0, puntos - 5);
        historia = `😈 ¡Oh no, ${jugador}! 😈<br><br>
        ${companero.nombreMostrar} es el TRAIDOR. Una sombra oscura cruza su mirada...
        Aunque al principio parece amable, sospechas que algo anda mal.<br><br>
        ➖ Pierdes 5 puntos... Tendrás que ser cuidadoso.`;
    }
    
    container.innerHTML = `
        <div class="game-screen">
            <div class="scene-image">
                <img src="bosque.jpg" alt="Bosque Misterioso" onerror="this.style.display='none'; this.parentElement.innerHTML='${companero.nombre === 'Zuri' ? '🦊' : '🐦'}✨'">
            </div>
            ${mostrarEstado()}
            <div class="story-text">${historia}</div>
            <div class="choices">
                <button class="continue-btn" id="btnContinuarNivel1">▶ Adentrarse en el bosque ▶</button>
            </div>
        </div>
    `;
    
    document.getElementById("btnContinuarNivel1").onclick = () => {
        nivel = 2;
        mostrarNivel2();
    };
}

function mostrarNivel2() {
    container.innerHTML = `
        <div class="game-screen">
            <div class="scene-image">
                <img src="bosque.jpg" alt="Bosque Misterioso" onerror="this.style.display='none'; this.parentElement.innerHTML='🛤️🌲🛤️'">
            </div>
            ${mostrarEstado()}
            <div class="story-text">
                <p>🌲 El bosque se vuelve más denso... Llegas a un CRUCE DE CAMINOS 🌲</p>
                <p>${companero.esBueno ? 
                    `✨ ${companero.nombreMostrar} se acerca a tu oído y susurra: 
                    "El camino de la derecha es más seguro, he recorrido este bosque muchas veces" ✨` : 
                    `😈 ${companero.nombreMostrar} te señala con urgencia: 
                    "¡Ve por la izquierda, es mucho más rápido! Confía en mí..." 😈`}</p>
                <p>🌿 ¿Qué camino eliges? 🌿</p>
            </div>
            <div class="choices">
                <button id="caminoIzquierda">🌿 Camino Izquierdo (Tierra de Lobos)</button>
                <button id="caminoDerecha">🍂 Camino Derecho (Valle Escondido)</button>
            </div>
        </div>
    `;
    
    document.getElementById("caminoIzquierda").onclick = () => procesarCruce("izquierda", !companero.esBueno);
    document.getElementById("caminoDerecha").onclick = () => procesarCruce("derecha", companero.esBueno);
}

function procesarCruce(camino, esCorrecto) {
    let historia = "";
    if (esCorrecto) {
        playSound("correct");
        puntos += 30;
        vidas = Math.min(vidas + 1, 5);
        historia = `✅ ¡Decisión sabia, ${jugador}! ✅<br><br>
        Tomaste el camino ${camino === 'izquierda' ? 'izquierdo' : 'derecho'}. 
        ${companero.esBueno ? 
            `${companero.nombreMostrar} te guió correctamente. Encuentran un árbol lleno de FRUTAS MÁGICAS que restauran tu energía.` : 
            `A pesar de las dudas, tu instinto fue más fuerte que el engaño. Encuentras un cofre con monedas antiguas.`}
        <br><br>
        ➕ +30 puntos<br>
        ❤️ +1 vida adicional`;
    } else {
        playSound("wrong");
        puntos = Math.max(0, puntos - 10);
        vidas--;
        historia = `❌ ¡Oh no! El camino ${camino === 'izquierda' ? 'izquierdo' : 'derecho'} era una trampa ❌<br><br>
        ${companero.esBueno ? 
            `${companero.nombreMostrar} intentó advertirte, pero no escuchaste... Aparecen LOBOS HAMBRIENTOS y debes huir.` : 
            `${companero.nombreMostrar} ríe sombríamente mientras caes en la emboscada. ¡Era el plan del traidor!`}
        <br><br>
        ➖ -10 puntos<br>
        💔 -1 vida`;
    }
    
    if (vidas <= 0) {
        gameOver(false);
        return;
    }
    
    container.innerHTML = `
        <div class="game-screen">
            <div class="scene-image">
                <img src="bosque.jpg" alt="Bosque Misterioso" onerror="this.style.display='none'; this.parentElement.innerHTML='${esCorrecto ? '✅🍎✅' : '❌🐺❌'}'">
            </div>
            ${mostrarEstado()}
            <div class="story-text">${historia}</div>
            <div class="choices">
                <button class="continue-btn" id="btnSiguienteNivel2">▶ Continuar hacia el río ▶</button>
            </div>
        </div>
    `;
    
    document.getElementById("btnSiguienteNivel2").onclick = () => {
        nivel = 3;
        mostrarNivel3();
    };
}

function mostrarNivel3() {
    const opcionCorrecta = Math.random() < 0.5;
    
    container.innerHTML = `
        <div class="game-screen">
            <div class="scene-image">
                <img src="bosque.jpg" alt="Bosque Misterioso" onerror="this.style.display='none'; this.parentElement.innerHTML='🌊🌉🌊'">
            </div>
            ${mostrarEstado()}
            <div class="story-text">
                <p>🌊 El rugido del agua retumba en tus oídos. Un RÍO CAUDALOSO bloquea tu paso... 🌊</p>
                <p>${companero.esBueno ? 
                    `✨ ${companero.nombreMostrar} observa el agua con atención: 
                    "Hay señales... Confía en tu instinto para cruzar" ✨` : 
                    `😈 ${companero.nombreMostrar} parece nervioso y te apresura: 
                    "¡Date prisa! Cualquier camino sirve, ¡no hay tiempo que perder!" 😈`}</p>
                <p>💧 ¿Cómo cruzarás el río? 💧</p>
            </div>
            <div class="choices">
                <button id="opcionRio">💧 Cruzar nadando (Corriente rápida)</button>
                <button id="opcionPuente">🌉 Cruzar por el puente (Parece antiguo)</button>
            </div>
        </div>
    `;
    
    document.getElementById("opcionRio").onclick = () => procesarRio("nadando", opcionCorrecta);
    document.getElementById("opcionPuente").onclick = () => procesarRio("el puente", !opcionCorrecta);
}

function procesarRio(opcion, esCorrecto) {
    let historia = "";
    if (esCorrecto) {
        playSound("correct");
        puntos += 30;
        historia = `✅ ¡Excelente decisión, ${jugador}! ✅<br><br>
        Cruzaste por ${opcion === 'nadando' ? 'el río nadando' : 'el puente'}. 
        ${companero.esBueno ? 
            `${companero.nombreMostrar} te felicita: "Sabía que podías lograrlo". Al otro lado encuentras un TESORO ESCONDIDO.` : 
            `El traidor frunce el ceño al ver que tomaste la decisión correcta. ¡Encuentras una piedra rúnica que te da poder!`}
        <br><br>
        ➕ +30 puntos`;
    } else {
        playSound("wrong");
        puntos = Math.max(0, puntos - 15);
        vidas--;
        historia = `❌ ¡La ${opcion === 'nadando' ? 'corriente te arrastra' : 'madera del puente cruje peligrosamente'}! ❌<br><br>
        ${opcion === 'nadando' ? 
            'El agua está más turbulenta de lo que parecía. Chocas contra unas rocas y casi te ahogas.' : 
            'El puente se derrumba a medio camino. Logras sujetarte, pero no sales ileso.'}
        ${!companero.esBueno ? ` Mientras te recuperas, ves a ${companero.nombreMostrar} sonreír maliciosamente...` : ''}
        <br><br>
        ➖ -15 puntos<br>
        💔 -1 vida`;
    }
    
    if (vidas <= 0) {
        gameOver(false);
        return;
    }
    
    container.innerHTML = `
        <div class="game-screen">
            <div class="scene-image">
                <img src="bosque.jpg" alt="Bosque Misterioso" onerror="this.style.display='none'; this.parentElement.innerHTML='${esCorrecto ? '💎✨💎' : '💧❌💧'}'">
            </div>
            ${mostrarEstado()}
            <div class="story-text">${historia}</div>
            <div class="choices">
                <button class="continue-btn" id="btnSiguienteNivel3">▶ Avanzar al Templo Final ▶</button>
            </div>
        </div>
    `;
    
    document.getElementById("btnSiguienteNivel3").onclick = () => {
        nivel = 4;
        mostrarNivel4();
    };
}

function mostrarNivel4() {
    container.innerHTML = `
        <div class="game-screen">
            <div class="scene-image">
                <img src="bosque.jpg" alt="Bosque Misterioso" onerror="this.style.display='none'; this.parentElement.innerHTML='🏛️🔮🏛️'">
            </div>
            ${mostrarEstado()}
            <div class="story-text">
                <p>🏛️ Ante tus ojos aparece el TEMPLO SAGRADO, corazón del bosque... 🏛️</p>
                <p>${companero.esBueno ? 
                    `✨ ${companero.nombreMostrar} se inclina respetuosamente: 
                    "Has llegado lejos, ${jugador}. Responde con sabiduría y el bosque te recompensará" ✨` : 
                    `😈 ${companero.nombreMostrar} se pone pálido y tartamudea: 
                    "D-Date prisa... Responde cualquier cosa... ¡Tenemos que irnos!" 😈`}</p>
                <p style="margin-top: 15px; font-size: 1.3em; color: #ffd700;">🔮 ADIVINA EL ACERTIJO: 🔮</p>
                <p style="font-size: 1.2em; font-style: italic;">"¿Qué se moja mientras más seca está?"</p>
                <input type="text" id="respuestaInput" placeholder="Tu respuesta..." autocomplete="off">
                <br>
                <button id="btnResponder">✨ Responder Acertijo ✨</button>
            </div>
        </div>
    `;
    
    document.getElementById("btnResponder").onclick = () => {
        const input = document.getElementById("respuestaInput");
        const respuesta = input ? input.value.trim().toLowerCase() : "";
        
        if (respuesta === "toalla") {
            playSound("correct");
            puntos += 50;
            const historiaFinal = `✅ ¡RESPUESTA CORRECTA, ${jugador}! ✅<br><br>
            El templo se ilumina con una luz dorada. El espíritu del bosque aparece y te sonríe.<br>
            "${companero.nombreMostrar} resultó ser ${companero.esBueno ? 'un verdadero aliado' : 'un engañoso traidor que no logró detenerte'}...<br>
            Has demostrado tu valentía y sabiduría. El corazón del bosque es tuyo."<br><br>
            ➕ +50 puntos`;
            
            container.innerHTML = `
                <div class="game-screen">
                    <div class="scene-image">
                        <img src="bosque.jpg" alt="Bosque Misterioso" onerror="this.style.display='none'; this.parentElement.innerHTML='🏆✨🌟✨🏆'">
                    </div>
                    ${mostrarEstado()}
                    <div class="story-text">${historiaFinal}</div>
                    <div class="choices">
                        <button class="continue-btn" id="btnVerFinal">🏆 Ver Final del Juego 🏆</button>
                    </div>
                </div>
            `;
            document.getElementById("btnVerFinal").onclick = () => gameOver(true);
        } else {
            playSound("wrong");
            vidas--;
            
            if (vidas <= 0) {
                gameOver(false);
            } else {
                const historiaError = `❌ "INCORRECTO" - retumba una voz en el templo ❌<br><br>
                La respuesta "${respuesta}" no es la correcta. Una sombra te envuelve por un momento...<br>
                El espíritu del bosque te da otra oportunidad. Te quedan ${vidas} vidas.<br><br>
                💔 -1 vida<br>
                🔍 Pista: Es un objeto que usas todos los días para secarte`;
                
                container.innerHTML = `
                    <div class="game-screen">
                        <div class="scene-image">
                            <img src="bosque.jpg" alt="Bosque Misterioso" onerror="this.style.display='none'; this.parentElement.innerHTML='❌🔮❌'">
                        </div>
                        ${mostrarEstado()}
                        <div class="story-text">${historiaError}</div>
                        <div class="choices">
                            <button class="continue-btn" id="btnReintentar">🔄 Intentar de Nuevo 🔄</button>
                        </div>
                    </div>
                `;
                document.getElementById("btnReintentar").onclick = () => mostrarNivel4();
            }
        }
    };
}

function gameOver(gano) {
    juegoActivo = false;
    playSound("wrong");
    
    const bgMusic = document.getElementById("bgMusic");
    if (bgMusic) {
        bgMusic.pause();
        bgMusic.currentTime = 0;
    }
    
    let titulo = "";
    let mensaje = "";
    
    if (gano) {
        titulo = "🏆 ¡VICTORIA! 🏆";
        mensaje = `¡FELICIDADES ${jugador.toUpperCase()}! ✨<br><br>
        Has llegado al corazón del bosque y desbloqueado sus secretos milenarios.
        ${companero.esBueno ? 
            `${companero.nombreMostrar} se despide con una reverencia, prometiendo recordar tu valentía para siempre.` : 
            `${companero.nombreMostrar} huye avergonzado, revelando que el verdadero poder siempre estuvo dentro de ti.`}
        Los árboles susurran tu nombre mientras te conviertes en una leyenda del Bosque de las Sombras.`;
    } else {
        titulo = "💀 GAME OVER 💀";
        mensaje = `${jugador}, la oscuridad del bosque te ha consumido...<br><br>
        ${vidas <= 0 ? 
            'Tus heridas son demasiado graves y el bosque reclama tu esencia...' : 
            'El traidor se ríe mientras te abandonas a tu destino...'}
        ${companero && !companero.esBueno ? 
            `Al final, ${companero.nombreMostrar} revela su verdadera naturaleza. Era el traidor desde el principio.` : 
            companero && companero.esBueno ? 
            `${companero.nombreMostrar} intentó ayudarte, pero el destino fue implacable.` : 
            'El misterio del bosque seguirá sin resolverse...'}`;
    }
    
    container.innerHTML = `
        <div class="welcome-screen">
            <h1>${titulo}</h1>
            <div class="scene-image">
                <img src="bosque.jpg" alt="Bosque Misterioso" onerror="this.style.display='none'; this.parentElement.innerHTML='${gano ? '🏆✨🌟✨🏆' : '💀🌑💀'}'">
            </div>
            <div class="story-text">
                <p style="font-size: 1.1em; line-height: 1.8;">${mensaje}</p>
                <hr style="margin: 20px 0; border-color: #ffd700;">
                <p>⭐ Puntuación final: <strong style="color: #ffd700; font-size: 1.3em;">${puntos}</strong> puntos ⭐</p>
                <p>📊 Niveles completados: <strong>${gano ? 4 : nivel-1}/4</strong> 📊</p>
                <p>🐾 Compañero: <strong>${companero ? companero.nombreMostrar : 'Ninguno'} ${companero && companero.esBueno ? '(Leal)' : companero && !companero.esBueno ? '(Traidor)' : ''}</strong></p>
                <p>❤️ Vidas restantes: ${vidas > 0 ? vidas : 0}/3</p>
            </div>
            <button class="restart-btn" id="btnReiniciar">🔄 Jugar de Nuevo 🔄</button>
        </div>
    `;
    
    document.getElementById("btnReiniciar").onclick = () => {
        const bgMusic = document.getElementById("bgMusic");
        if (bgMusic) {
            bgMusic.pause();
            bgMusic.currentTime = 0;
        }
        mostrarBienvenida();
    };
}

// ==================== ESTO ARREGLA TODO ====================
// Espera a que el HTML termine de cargar antes de mostrar el juego
document.addEventListener('DOMContentLoaded', function() {
    mostrarBienvenida();
});