
let geheimGetal = Math.floor(Math.random() * 100) + 1;
let gok = 0;
let pogingen = 0;

while (gok !== geheimGetal) {
    gok = Number(prompt("Raad het geheime getal tussen 1 en 100:"));
    pogingen++;

    if (gok > geheimGetal) {
        alert("Te hoog!");
    } else if (gok < geheimGetal) {
        alert("Te laag!");
    } else {
        alert(`Gefeliciteerd! Je had ${pogingen} pogingen nodig.`);
    }
}

