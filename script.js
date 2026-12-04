// Variables
let bouton = document.getElementById("btn-panier");
let compteur = document.getElementById("compteur");
let message = document.getElementById("message");
let format = document.getElementById("format");
let prix = document.getElementById("prix");

let nombre = 0;
let prixActuel = 120; // prix dyal 250 ml f l-bidaya
let total = 0;

// 1. Mli n-beddel format, prix kay-tbeddel
format.addEventListener("change", function() {
  prixActuel = Number(format.value);
  let texteFormat = format.options[format.selectedIndex].text;
  let taille = texteFormat.split(" - ")[0];
  prix.textContent = prixActuel + " DH · " + taille;

  // Ila kan deja chi 7aja f panier, n-3awed n-7seb total
  total = nombre * prixActuel;
  message.textContent = "Total : " + total + " DH";
});

// 2. Mli n-brek 3la bouton, n-7seb total
bouton.addEventListener("click", function() {
  nombre = nombre + 1;
  compteur.textContent = nombre;

  // HNA FIN L-7SAB
  total = nombre * prixActuel;

  message.textContent = "✅ Produit ajouté ! Total : " + total + " DH";
  message.style.color = "green";
  message.style.fontWeight = "bold";

  bouton.textContent = "Ajouté !";
  setTimeout(function() {
    bouton.textContent = "Ajouter au panier";
  }, 1500);
});