let leeftijd = Number(prompt("Wat is je leeftijd?"));

let categorie;
let korting = 0;

if (leeftijd >= 0 && leeftijd <= 12) {
    categorie = "Kind 👶";
    korting = 50;
} else if (leeftijd >= 13 && leeftijd <= 17) {
    categorie = "Tiener 🧒";
    korting = 25;
} else if (leeftijd >= 18 && leeftijd <= 24) {
    categorie = "Jongvolwassene 🧑";
    korting = 0;
} else if (leeftijd >= 25 && leeftijd <= 64) {
    categorie = "Volwassene 🧔";
    korting = 0;
} else if (leeftijd >= 65) {
    categorie = "Senior 👴";
    korting = 30;
} else {
    categorie = "Ongeldige leeftijd";
}

let geboortejaar = new Date().getFullYear() - leeftijd;

document.body.innerHTML = `
    <h1>Leeftijdscategorieën</h1>
    <p><strong>Leeftijd:</strong> ${leeftijd}</p>
    <p><strong>Categorie:</strong> ${categorie}</p>
    <p><strong>Geboortejaar:</strong> ${geboortejaar}</p>
    <p><strong>Korting:</strong> ${korting}%</p>
`;
;
