function envoyerwhatsApp() {
    const nom = document.querySelector(
        'input[name="nom"]'
    ).value.trim();

    const email = document.querySelector(
        'input[name="email"]'
    ).value.trim()

    const messege = document.querySelector(
        '#message'
    ).value.trim()

    if (!nom || !email || !
messege) {
    alert("Fenoy ny faritra azafady!");
    return;
}
const numero = "261385865466";

const texte = 
"Bonjour, je suis " + nom +
"\nMon email : " + email +
"\nMon message : " + messege;

const lieu = 
"https://wa.me/" + numero +
"?text=" + encodeURIComponent(texte);
window.location.href = lieu;
}