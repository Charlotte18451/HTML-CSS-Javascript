
let wachtwoord;

do {
    wachtwoord = prompt("Voer het wachtwoord in:");

    if (wachtwoord !== "javascript123") {
        alert("Fout wachtwoord, probeer opnieuw.");
    }

} while (wachtwoord !== "javascript123");

alert("✅ Correct! Toegang verleend.");

