const startBtn = document.getElementById("startBtn");
const menu = document.getElementById("menu");
const game = document.getElementById("game");

const player = document.getElementById("player");

const overlay = document.getElementById("overlay");
const card = document.getElementById("card");

let x = 50;
let y = 50;

let heartsCollected = 0;
let finalMostrado = false;

const fotos = [
    "assets/foto1.jpg",
    "assets/foto2.jpg",
    "assets/foto3.jpg",
    "assets/foto4.jpg"
];

const premios = [
{
    title:"☀️ Buenos días",
    text:"Espero que hoy tengas un día tan bonito como tu sonrisa."
},
{
    title:"🌷 Gracias",
    text:"Gracias por acompañarme en los días fáciles y en los difíciles."
},
{
    title:"✨ Mi persona favorita",
    text:"Si pudiera elegir de nuevo, te volvería a elegir a ti."
},
{
    title:"🌈 Un deseo",
    text:"Deseo que hoy te pasen cosas bonitas y que tengas muchos motivos para sonreír."
},
{
    title:"💖 Un recuerdo",
    text:"Cada momento contigo termina convirtiéndose en uno de mis recuerdos favoritos."
},
{
    title:"🎨 Vale Canjeable",
    text:"Canjeable por una tarde pintando un lienzo juntos."
},
{
    title:"💆 Vale Canjeable",
    text:"Canjeable por un masaje con aceitito realizado con mucho amor."
},
{
    title:"🧺 Vale Canjeable",
    text:"Canjeable por un picnic juntos donde tú elijas."
}
];

startBtn.onclick = () => {

    menu.style.display = "none";
    game.style.display = "block";

};

function mostrarVale(i){

    if(!premios[i]) return;

    document.getElementById("cardTitle").textContent =
        premios[i].title;

    document.getElementById("cardText").textContent =
        premios[i].text;

    card.classList.add("show");
    overlay.classList.add("show");
}

function cerrarCard(){

    card.classList.remove("show");
    overlay.classList.remove("show");

    if(
        heartsCollected === 8 &&
        !finalMostrado
    ){

        finalMostrado = true;

        setTimeout(() => {

            document.getElementById("cardTitle").textContent =
                "🎉 Misión Completada 🎉";

            document.getElementById("cardText").textContent =
                "Has encontrado todos los recuerdos y vales especiales. Gracias por existir, por acompañarme y por hacer mis días más felices. ❤️";

            document.getElementById("cartaBtn").style.display =
                "inline-block";

            card.classList.add("show");
            overlay.classList.add("show");

        }, 300);
    }
}

function abrirCarta(){

    document.getElementById("cardTitle").textContent =
        "💌 Carta Para Mi Esposita";

    document.getElementById("cardText").textContent =
        "Hoy quería recordarte lo especial que eres para mí. Gracias por cada sonrisa, cada abrazo y cada momento compartido. Espero que este pequeño juego te haya sacado una sonrisa y te recuerde lo especial que eres para mí. Te amo muchísimo y deseo que tengas un día maravilloso lleno de alegría, amor y momentos bonitos. ❤️";
}

function move(dx, dy){

    x += dx;
    y += dy;

    player.style.left = x + "px";
    player.style.top = y + "px";

    document.querySelectorAll(".heart").forEach(heart => {

        const hx = parseInt(heart.style.left);
        const hy = parseInt(heart.style.top);

        if(
            Math.abs(x - hx) < 50 &&
            Math.abs(y - hy) < 50
        ){

            const premioIndex =
                parseInt(heart.dataset.premio);

            heart.remove();

            heartsCollected++;

            const indiceFoto =
                heartsCollected % fotos.length;

            document.getElementById("playerImg").src =
                fotos[indiceFoto];

            mostrarVale(premioIndex);
        }
    });
}

document.getElementById("up").onclick =
    () => move(0,-20);

document.getElementById("down").onclick =
    () => move(0,20);

document.getElementById("left").onclick =
    () => move(-20,0);

document.getElementById("right").onclick =
    () => move(20,0);