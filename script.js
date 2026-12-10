let mensajesRestantes = [];

const mensajes = [
    "Eres una persona muy especial",
    "Nunca olvides lo increíble que eres ✨",
    "El mundo es mejor porque existes",
    "Siempre habrá alguien pensando en ti",
    "Sigue brillando como lo haces siempre",
    "Eres capaz de lograr cosas maravillosas",
    "Iluminas mi vida",
    "Te amooo",
    "Te quiero mucho",
    "Gracias por existir",
    "Siempre estaré aquí para ti",
    "I am proud of you",
    "Te adoro",
    "Te admiro",
    "Te amo con todo mi corazón",
    "Eres más que suficiente",
    "Tú puedes, mailov",
    "Para ti mibida 🌹",
    "Cuentas conmigo",
    "Even at my worst, I'm best with you",
    "Brillaaaaa corazonnn",
    "¿Ya te dije que te amo?",
    "Siempre contigo, aunque no esté ahí <3",
    "Eres como un rayito de sol en los días fríos",
    "Abrazoooo 🫂",
    "Me haces feliz",
    "Eres increíble",
    "Gracias por ser así como eres",
    "Gracias por estar para mí",
    "Y como dijeron los Perdidos: Don't you ever tell yourself that you're not enough",
    "Nunca olvides lo especial que eres para mí",
    "You showed me a power that is strong enough to bring sun to the darkest days",
    "Mis días son mejores gracias a ti",
    "Eres mi persona favorita",
    "Vamos mis amores, vamoss",
    "Me importas",
    "El mundo es mejor contigo",
    "Te he visto enfrente sonriente, valiente, te quiero tanto 🎶",
    "Te quiero como no tienes idea",
    "I'll be there for you",
    "No hay día en que no seas increíble",
    "Eres de lo mejor que me ha pasado",
    "You're the best",
    "Siempre que estoy contigo todo es mejor",
    "Everything has been better since you came to my life ❤️",
    "Si parece imposible alcanzar una estrella, yo lo haría por ti 💫"
];

const modal = document.getElementById("modal");
const mensaje = document.getElementById("mensaje");

function mostrarMensaje() {
    if (mensajesRestantes.length === 0) {
        mensajesRestantes = [...mensajes];
    }

    const indice = Math.floor(Math.random() * mensajesRestantes.length);
    mensaje.textContent = mensajesRestantes.splice(indice, 1)[0];
    modal.showModal();
}

document.getElementById("mostrar-mensaje").addEventListener("click", mostrarMensaje);
document.getElementById("cerrar-modal").addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.close();
    }
});
modal.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.open) {
        event.preventDefault();
        modal.close();
    }
});

const carrusel = document.querySelector(".carrusel");
const pistas = carrusel.querySelector(".carrusel-pistas");
const cartas = [...carrusel.querySelectorAll(".carrusel-carta")];
const puntos = carrusel.querySelector(".carrusel-puntos");
let cartaActiva = 0;
let inicioTactil = null;

cartas.forEach((_, indice) => {
    const punto = document.createElement("button");
    punto.type = "button";
    punto.className = "carrusel-punto";
    punto.setAttribute("aria-label", `Mostrar cartita ${indice + 1}`);
    punto.addEventListener("click", () => mostrarCarta(indice));
    puntos.appendChild(punto);
});

const botonesPunto = [...puntos.querySelectorAll(".carrusel-punto")];

function mostrarCarta(indice) {
    cartaActiva = (indice + cartas.length) % cartas.length;
    pistas.style.transform = `translateX(-${cartaActiva * 100}%)`;

    cartas.forEach((carta, index) => {
        const activa = index === cartaActiva;
        carta.classList.toggle("carrusel-carta--activa", activa);
        carta.setAttribute("aria-hidden", String(!activa));
    });

    botonesPunto.forEach((punto, index) => {
        const activa = index === cartaActiva;
        punto.classList.toggle("carrusel-punto--activo", activa);
        punto.setAttribute("aria-current", activa ? "true" : "false");
    });
}

carrusel.querySelector(".carrusel-anterior").addEventListener("click", () => {
    mostrarCarta(cartaActiva - 1);
});

carrusel.querySelector(".carrusel-siguiente").addEventListener("click", () => {
    mostrarCarta(cartaActiva + 1);
});

carrusel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") mostrarCarta(cartaActiva - 1);
    if (event.key === "ArrowRight") mostrarCarta(cartaActiva + 1);
});

carrusel.addEventListener("touchstart", (event) => {
    inicioTactil = event.changedTouches[0].clientX;
}, { passive: true });

carrusel.addEventListener("touchend", (event) => {
    if (inicioTactil === null) return;
    const diferencia = event.changedTouches[0].clientX - inicioTactil;
    if (Math.abs(diferencia) > 40) {
        mostrarCarta(cartaActiva + (diferencia < 0 ? 1 : -1));
    }
    inicioTactil = null;
}, { passive: true });

mostrarCarta(0);

const imagenInferior = document.getElementById("imagen-inferior");
const claveUltimaImagen = "paraVic-ultima-imagen";

async function cambiarImagenInferior() {
    try {
        const respuesta = await fetch("images/manifest.json", { cache: "no-store" });
        if (!respuesta.ok) {
            throw new Error(`No se pudo cargar images/manifest.json (${respuesta.status}).`);
        }

        const manifiesto = await respuesta.json();
        if (!Array.isArray(manifiesto.images)) {
            throw new Error("El manifiesto debe incluir una lista llamada 'images'.");
        }

        const archivos = manifiesto.images.filter((nombre) =>
            typeof nombre === "string" &&
            /^[^/\\]+\.(jpe?g|png|webp|gif|avif)$/i.test(nombre)
        );

        if (archivos.length === 0) {
            console.warn("Agrega los nombres de tus imágenes a images/manifest.json.");
            return;
        }

        let ultimaImagen = null;
        try {
            ultimaImagen = localStorage.getItem(claveUltimaImagen);
        } catch (error) {
            console.warn("No se pudo leer la última imagen mostrada.", error);
        }

        const rutas = archivos.map((archivo) => `images/${encodeURIComponent(archivo)}`);
        const indiceAnterior = rutas.indexOf(ultimaImagen);
        const indice = indiceAnterior < 0
            ? Math.floor(Math.random() * rutas.length)
            : (indiceAnterior + 1) % rutas.length;
        const ruta = rutas[indice];

        imagenInferior.src = ruta;
        imagenInferior.alt = "Un recuerdo";

        try {
            localStorage.setItem(claveUltimaImagen, ruta);
        } catch (error) {
            console.warn("No se pudo guardar la última imagen mostrada.", error);
        }
    } catch (error) {
        console.error("No se pudo cambiar la imagen inferior.", error);
    }
}

cambiarImagenInferior();