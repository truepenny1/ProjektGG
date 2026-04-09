let gry = [
    ["The Forest", "Gra survivalowa, w której budujesz bazę i walczysz o przetrwanie na wyspie pełnej mutantów."],
    ["Red Dead Redemption 2", "Epicka opowieść o kowbojach na Dzikim Zachodzie z ogromnym, otwartym światem."],
    ["Elden Ring", "Trudna gra akcji RPG w mrocznym świecie fantasy, pełna potężnych bossów i tajemnic."],
    ["League of Legends", "Sieciowa gra MOBA gdzie bitwa dzieje się na arenie Summoner's rift."],
    ["Roblox", "Platforma do tworzenia i grania w miliony gier stworzonych przez innych użytkowników."],
    ["Valorant", "Taktyczna strzelanka drużynowa z unikalnymi umiejętnościami postaci."]
];

let ciekawostki = [
    "Fun fact Creeper powstał przez przypadek!",
    "Najlepszy build w grze zależy tylko od Ciebie.",
    "Pac-Man pierwotnie miał nazywać się Puck-Man."
];

window.onload = function() {
    wyswietlGry(gry);
    pokazLosowaCiekawostke();
}

function wyswietlGry(listaDanych) {
    let kontener = document.querySelector("#lista-gier");
    kontener.innerHTML = "";
    for (let i = 0; i < listaDanych.length; i++) {
        let nazwa = listaDanych[i][0];
        let opis = listaDanych[i][1];
        let klasa = "";
        if (nazwa === "The Forest") klasa = "kafelek-theforest";
        else if (nazwa === "Red Dead Redemption 2") klasa = "kafelek-rdr2";
        else if (nazwa === "Elden Ring") klasa = "kafelek-elden";
        else if (nazwa === "League of Legends") klasa = "kafelek-lol";
        else if (nazwa === "Roblox") klasa = "kafelek-roblox";
        else if (nazwa === "Valorant") klasa = "kafelek-valorant";
        kontener.innerHTML += `
            <div class='karta-gry ${klasa}'>
                <h4>${nazwa}</h4>
                <p>${opis}</p>
            </div>
        `;
    }
}

function przelaczMotyw() {
    let body = document.body;
    let przycisk = document.querySelector(".header-sekcja .przycisk");
    body.classList.toggle("dark-mode");

    if(body.classList.contains("dark-mode")) {
        przycisk.innerHTML = "Zmień na Jasny";
    } else {
        przycisk.innerHTML = "Zmień na Ciemny";
    }
}

function filtrujGry() {
    let tekst = document.querySelector("#szukaj").value.toLowerCase();

    let wynik = gry.filter(function(g) {
        return g[0].toLowerCase().includes(tekst);
    });

    wyswietlGry(wynik);
}

function zalogujMnie() {
    let imie = document.querySelector("#login-input").value;
    let napis = document.querySelector("#wiadomosc-login");
    
    if (imie.trim() === "") {
        napis.innerText = "Proszę uzupełnić imię!";
        napis.style.color = "red";
    } else {
        napis.innerText = "Witaj "  + imie + "!";
        napis.style.color = "green";
    }
}

function pokazLosowaCiekawostke() {
    let index = Math.floor(Math.random() * ciekawostki.length);
    document.querySelector("#ciekawostka-kontener").innerText = ciekawostki[index];
}