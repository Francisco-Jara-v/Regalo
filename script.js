const historia = [
  // BIENVENIDA
  {
    title: "Feliz cumpleaños ❤️",
    image: "images/inicio/amor.jpg",
    text: "Buenos días, mi princesita ☀️\n\nHoy no pude quedarme contigo, pero quería que empezaras tu cumpleaños recordando todo lo que somos.\n\nAvanza con calma ❤️",
    buttonText: "Empezar"
  },

  // INICIO
  {
    title: "Nuestra primera cita",
    image: "images/inicio/primera_cita.jpg",
    text: "Sin saberlo, ese día empezó algo que hoy es lo más lindo que tengo."
  },
  {
    title: "Cuando nos escondíamos",
    image: "images/inicio/escondidos.jpg",
    text: "Y aun así, siempre quise estar contigo."
  },
  {
    title: "Cuando te pedí pololeo",
    image: "images/inicio/pololeo.jpg",
    text: "No tenía dudas, solo ganas de elegirte."
  },
  {
    title: "Cuando empezamos a vivir juntos",
    image: "images/inicio/viviendo_juntos.jpg",
    text: "Y entendí que el hogar eras tú."
  },

  // VIAJES
  {
    title: "Tacna 🇵🇪",
    image: "images/viajes/tacna.jpg",
    text: "Nuestro primer viaje juntos."
  },
  {
    title: "Arequipa 🇵🇪",
    image: "images/viajes/arequipa.jpg",
    text: "Confirmamos que viajamos increíble."
  },
  {
    title: "Mendoza 🇦🇷",
    image: "images/viajes/mendoza.jpg",
    text: "Risas, alfajores y tú."
  },
  {
    title: "San Andrés 🇨🇴",
    image: "images/viajes/san_andres.jpg",
    text: "Playas lindas hay muchas, pero contigo fue perfecto."
  },
  {
    title: "Brasil 🇧🇷",
    image: "images/viajes/brasil.jpeg",
    text: "Y aún así, sigues sorprendiéndome."
  },

  // ESCAPADAS
  {
    title: "Escapaditas rápidas ❤️",
    images: [
      "images/escapadas/arica.jpg",
      "images/escapadas/chusmiza.jpeg",
      "images/escapadas/humberstone.jpeg",
      "images/escapadas/santiago.jpg",
      "images/escapadas/up.jpg"
    ],
    text: "No necesitábamos ir tan lejos para ser felices."
  },

  // CIERRE PREVIO
  {
    title: "Gracias por todo 💖",
    image: "images/inicio/sin.jpg",
    text: "Te elijo hoy, mañana y siempre. Feliz cumpleaños, amor."
  }
];

let index = 0;

const title = document.getElementById("title");
const text = document.getElementById("text");
const button = document.getElementById("nextBtn");
const card = document.getElementById("card");
const imageContainer = document.getElementById("imageContainer");

function render() {
  card.classList.remove("fade");
  void card.offsetWidth;
  card.classList.add("fade");

  const item = historia[index];

  title.innerText = item.title;
  text.innerText = item.text;

  imageContainer.innerHTML = "";
  imageContainer.className = "";

  // COLLAGE CON ENTRADA PROGRESIVA
  if (item.images) {
    imageContainer.classList.add("collage");
    item.images.forEach((src, i) => {
      const img = document.createElement("img");
      img.src = src;
      img.style.opacity = 0;
      img.style.transition = "opacity 1.2s ease";
      imageContainer.appendChild(img);

      setTimeout(() => {
        img.style.opacity = 1;
      }, i * 600);
    });
  } else {
    const img = document.createElement("img");
    img.src = item.image;
    img.classList.add("single");
    imageContainer.appendChild(img);
  }

  button.innerText = item.buttonText || (index === historia.length - 1 ? "Te amo ❤️" : "Seguir");
}

button.addEventListener("click", () => {
  if (index < historia.length - 1) {
    index++;
    render();
  } else {
    mostrarFinal();
  }
});

function mostrarFinal() {
  const inicioPololeo = new Date("2023-06-17");
  const hoy = new Date();
  const diasJuntos = Math.floor((hoy - inicioPololeo) / (1000 * 60 * 60 * 24));

  title.innerText = "Siempre contigo ❤️";
  text.innerText = "";
  imageContainer.innerHTML = "";
  imageContainer.className = "";

  const msg = document.createElement("p");
  msg.innerHTML = `
    Desde el <strong>17 de junio de 2023</strong><br>
    llevo eligiéndote todos los días.<br><br>
    <strong>${diasJuntos} días juntos y contando…</strong><br><br>
    <em>Aunque hoy esté trabajando,<br>mi corazón está contigo ❤️</em>
  `;
  msg.style.fontSize = "16px";

  imageContainer.appendChild(msg);
  button.style.display = "none";

  iniciarCorazones();
}

function iniciarCorazones() {
  const interval = setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerText = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = 14 + Math.random() * 20 + "px";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 8000);
  }, 450);

  setTimeout(() => clearInterval(interval), 20000);
}

render();