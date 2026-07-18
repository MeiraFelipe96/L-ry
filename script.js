window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});

document.addEventListener("DOMContentLoaded", () => {
    const gifs = document.querySelectorAll(".story-gif");

    gifs.forEach((gif, i) => {
        gif.style.position = "fixed";
        gif.style.bottom = "10px";
        gif.style.left = `${10 + i * 18}%`;
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector(".carousel-container");

    if (container) {
        const items = container.querySelectorAll("video, img");
        const total = items.length;

        items.forEach((item, i) => {
            const angle = (360 / total) * i;
            item.style.transform = `rotateY(${angle}deg) translateZ(300px)`;
        });
    }
});


// Para a navegação entre paginas
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        loadPage(link.dataset.page);
    });
});

async function loadPage(page, addHistory = true) {
    const response = await fetch(`pages/${page}.html`);

    const html = await response.text();

    document.getElementById("content").innerHTML = html;

    setActivePage(page);

    if (addHistory) {
        history.pushState({page}, "", "#" + page);
    }
}

function setActivePage(page) {
    document.querySelectorAll("nav a").forEach(link => {
        link.classList.remove("active");
        if (link.dataset.page === page) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("popstate", e => {
    const page = e.state?.page || "home";
    loadPage(page, false);
});


// Para a música
const welcomeScreen = document.getElementById("welcome-screen");
const music = document.getElementById("bgMusic");
const nameInput = document.getElementById("nameGate");
const nameError = document.getElementById("nameGateError");

function enterSite() {
    music.volume = 0.2;
    music.play();

    welcomeScreen.classList.add("hide");
    setTimeout(() => {
        welcomeScreen.remove();
        document.body.classList.add("entered");

        const initialPage = location.hash.replace("#", "") || "home";
        loadPage(initialPage, false);
    }, 1000);
}

nameInput.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;

    const value = nameInput.value.trim().toLowerCase();

    if (value === "lorenna") {
        enterSite();
    } else {
        nameError.classList.add("show");
        nameInput.classList.add("shake");
        nameInput.value = "";
        setTimeout(() => nameInput.classList.remove("shake"), 500);
    }
});

nameInput.addEventListener("input", () => {
    nameError.classList.remove("show");
});



/* Particulas inicio */

const sparkleContainer = document.querySelector(".sparkles");

for (let i = 0; i < 35; i++) {
    const sparkle = document.createElement("span");

    sparkle.style.left = Math.random() * 100 + "%";

    const size = Math.random() * 4 + 2;

    sparkle.style.width = size + "px";
    sparkle.style.height = size + "px";

    sparkle.style.animationDuration =
        (Math.random() * 5 + 6) + "s";

    sparkle.style.animationDelay =
        Math.random() * 8 + "s";

    sparkle.style.opacity = Math.random() * 0.8;

    sparkleContainer.appendChild(sparkle);
}