const music = document.getElementById("bgMusic");

function startAdventure() {
    document.querySelector(".hero").style.display = "none";
    document.querySelector(".map-section").style.display = "flex";
    music.play();
    typeWriter();
}

function showWanted() {
    document.querySelector(".map-section").style.display = "none";
    document.querySelector(".wanted-section").style.display = "flex";
}

function openChest() {
    document.querySelector(".wanted-section").style.display = "none";
    document.querySelector(".final-section").style.display = "flex";

    const flag = document.getElementById("luffyFlag");

    setTimeout(() => {
        flag.classList.add("active");
    }, 800);

    setTimeout(() => {
        const text = document.getElementById("onePieceText");
        text.innerHTML = "💎 El One Piece... eres tú.";
        text.classList.add("show");
    }, 2500);
}


const story = "Desde el primer día supe que esta aventura sería diferente. Como en el Grand Line, hemos pasado tormentas, risas y momentos inolvidables… pero descubrí algo más valioso que cualquier tesoro.";

let i = 0;

function typeWriter() {
    if (i < story.length) {
        document.getElementById("pirateText").innerHTML += story.charAt(i);
        i++;
        setTimeout(typeWriter, 35);
    }
}
