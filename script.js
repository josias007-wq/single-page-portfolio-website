document.getElementById("form-recommandation").addEventListener("submit", function (event) {
  event.preventDefault();
  var nom = document.getElementById("nom").value;
  var message = document.getElementById("message").value;
  var article = document.createElement("article");
  var texte = document.createElement("p");
  texte.textContent = "« " + message + " »";
  var auteur = document.createElement("p");
  var gras = document.createElement("strong");
  gras.textContent = nom;
  auteur.appendChild(gras);
  article.appendChild(texte);
  article.appendChild(auteur);
  document.getElementById("liste-recommandations").appendChild(article);
  document.getElementById("confirmation").textContent = "Merci ! Votre recommandation a été ajoutée.";
  this.reset();
});
console.log("Portfolio de Josias Julio GBLONDOUNME chargé.");