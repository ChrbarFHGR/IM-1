const formular = document.querySelector('.kontaktformular');
const dankefenster = document.querySelector('#dankefenster');

formular.addEventListener('submit', (event) => { // läuft nur, wenn alle Pflichtfelder richtig ausgefüllt sind
    event.preventDefault(); // Seite wird nicht neu geladen
    dankefenster.showModal(); // Fenster öffnen, Hintergrund wird blockiert
    formular.reset(); // Felder wieder leeren
});