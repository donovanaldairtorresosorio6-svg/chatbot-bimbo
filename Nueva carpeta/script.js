// Flujo de preguntas iniciales
const preguntas = [
  "Hola... Bienvenido(a) !!!! Es un gusto para nosotros que estés interesado en formar parte de nuestro equipo. PONGAMOS LAS MANOS AL PAN",
  "Iniciaremos con tu proceso de reclutamiento virtual",
  "¿Cuál es tu nombre completo?",
  "¿Cuál es tu edad?",
  "¿Cuál es tu número de contacto y proporciona un correo electrónico?",
  "Actualmente, ¿te encuentras disponible para trabajar tiempo completo o medio tiempo?",
  "¿Cuál es la vacante por la que estás interesado(a)?",
  "¿Cuántos años de experiencia tienes en el puesto?",
  "¿Cuál fue tu último nivel de estudios y en qué área?",
  "¿Qué habilidades o herramientas dominas relacionadas con este puesto?",
  "¿Por qué te interesa este puesto o la empresa?",
  "En caso de ser contactado por vía telefónica o correo electrónico, deberás presentar la siguiente documentación, esto con el fin de agilizar este proceso:",
  "Identificación oficial, CURP, RFC, Número de Seguridad Social, Comprobante de domicilio no mayor a 3 meses, Curriculum Vitae, Cartas de recomendación laborales o personales, Fotografía tamaño infantil",
  "¿Tienes alguna duda adicional? (Responde SI o NO)"
];

let paso = 0;
let estado = "preguntas"; // controla en qué parte del flujo estamos

// Mostrar la primera pregunta
window.onload = () => {
  addMessage(preguntas[paso], "bot");
};

function sendMessage() {
  const input = document.getElementById("user-input");
  const mensaje = input.value.trim();
  if (mensaje === "") return;

  addMessage(mensaje, "user");
  input.value = "";

  manejarFlujo(mensaje);
}

function manejarFlujo(respuesta) {
  if (estado === "preguntas") {
    paso++;
    if (paso < preguntas.length) {
      setTimeout(() => addMessage(preguntas[paso], "bot"), 800);

      // si llegamos a la última pregunta (SI/NO dudas)
      if (paso === preguntas.length - 1) {
        estado = "dudaAdicional";
      }
    }
  } 
  else if (estado === "dudaAdicional") {
    if (respuesta.toLowerCase() === "si") {
      setTimeout(() => {
        addMessage("¿En qué podría ayudarte?", "bot");
        setTimeout(() => {
          addMessage("Esa información, podrías consultarla con un operador. ¿Te gustaría que te llame un operador? (Responde SI o NO)", "bot");
          estado = "llamarOperador";
        }, 1500);
      }, 800);
    } else if (respuesta.toLowerCase() === "no") {
      setTimeout(() => {
        addMessage("Gracias por haberte comunicado y postulado para formar parte de nuestro equipo, te deseamos suerte.....", "bot");
        estado = "final";
      }, 800);
    } else {
      repetirPregunta("dudaAdicional");
    }
  } 
  else if (estado === "llamarOperador") {
    if (respuesta.toLowerCase() === "si") {
      setTimeout(() => {
        addMessage("En breve te estará llamando un asesor. Gracias por haberte comunicado y postulado para formar parte de nuestro equipo, te deseamos suerte.....", "bot");
        estado = "final";
      }, 800);
    } else if (respuesta.toLowerCase() === "no") {
      setTimeout(() => {
        addMessage("Gracias por haberte comunicado y postulado para formar parte de nuestro equipo, te deseamos suerte.....", "bot");
        estado = "final";
      }, 800);
    } else {
      repetirPregunta("llamarOperador");
    }
  }
}

function repetirPregunta(contexto) {
  if (contexto === "dudaAdicional") {
    setTimeout(() => addMessage("Por favor responde solo con SI o NO 🙏", "bot"), 800);
  } else if (contexto === "llamarOperador") {
    setTimeout(() => addMessage("Por favor responde solo con SI o NO 🙏", "bot"), 800);
  }
}

function addMessage(texto, sender) {
  const chatBox = document.getElementById("chat-box");
  const msg = document.createElement("div");
  msg.className = "message " + sender;
  msg.innerText = texto;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}
