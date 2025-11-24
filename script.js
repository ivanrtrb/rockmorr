// ---- ГЕОЛОКАЦИЯ ----
function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition);
    } else {
        document.getElementById("location").innerText = "Геолокация не поддерживается.";
    }
}

function showPosition(pos) {
    document.getElementById("location").innerText =
        "Широта: " + pos.coords.latitude + 
        " | Долгота: " + pos.coords.longitude;
}


// ---- АНИМАЦИЯ ПРИ ПРОКРУТКЕ ----
let header = document.getElementById("topHeader");

window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
        header.classList.add("show");
    } else {
        header.classList.remove("show");
    }
});


// ---- СМЕНА ФОНА ----
function changeColor() {
    let randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
    document.body.style.background = randomColor;
    document.getElementById("currentColor").innerText = randomColor;
}
