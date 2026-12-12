const karten = document.querySelectorAll(".technikkarte");
let aktuell = 0; // Nummer der Karte, die gerade sichtbar ist (0 = erste)

function zeigeKarte(neu, buttonKlasse) {
    karten[aktuell].classList.remove("aktiv");

    // nach der letzten Karte wieder zur ersten, vor der ersten zur letzten
    aktuell = (neu + karten.length) % karten.length;

    karten[aktuell].classList.add("aktiv");

    // Fokus auf denselben Pfeil in der neuen Karte, damit man mit der Tastatur weiterklicken kann
    karten[aktuell].querySelector(buttonKlasse).focus();
}

document.querySelectorAll(".pfeilzurueck").forEach(function (button) {
    button.addEventListener("click", function () {
        zeigeKarte(aktuell - 1, ".pfeilzurueck");
    });
});

document.querySelectorAll(".pfeilweiter").forEach(function (button) {
    button.addEventListener("click", function () {
        zeigeKarte(aktuell + 1, ".pfeilweiter");
    });
});