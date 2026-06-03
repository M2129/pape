// =============================================
//  DONNÉES DE DÉPART
// =============================================

let produits = [
  { id: 1, nom: "Riz",       categorie: "Alimentaire", prix: 15000, stock: 10, disponible: true  },
  { id: 2, nom: "Huile",     categorie: "Alimentaire", prix: 1200,  stock: 0,  disponible: false },
  { id: 3, nom: "Savon",     categorie: "Hygiene",     prix: 500,   stock: 25, disponible: true  },
  { id: 4, nom: "Lait",      categorie: "Alimentaire", prix: 1000,  stock: 8,  disponible: true  },
  { id: 5, nom: "Shampoing", categorie: "Hygiene",     prix: 2500,  stock: 5,  disponible: true  },
];

let currentBtn = null;

// =============================================
//  AFFICHAGE DANS LA PAGE
// =============================================

function afficher(titre, methode, contenu) {
  document.getElementById("main-content").innerHTML =
    "<h2>" + titre + "</h2>" +
    "<p><strong>Méthode :</strong> <code>" + methode + "</code></p>" +
    "<hr>" +
    contenu;
}

// =============================================
//  GESTION DU BOUTON ACTIF
// =============================================

function show(section, btn) {
  document.querySelectorAll(".nav-item").forEach(function (b) {
    b.classList.remove("active");
  });
  if (btn) {
    btn.classList.add("active");
    currentBtn = btn;
  }
  sections[section]();
}

// =============================================
//  TOUTES LES SECTIONS
// =============================================

var sections = {

  // 1. forEach
  forEach: function () {
    var lignes = "";
    produits.forEach(function (p) {
      lignes += p.id + " - " + p.nom + " - " + p.prix + " FCFA - Stock : " + p.stock + "<br>";
    });
    afficher("1. Tous les produits", "forEach", lignes);
  },

  // 2. map
  map: function () {
    var noms = produits.map(function (p) {
      return p.nom;
    });
    afficher("2. Noms des produits", "map", "[" + noms.join(", ") + "]");
  },

  // 3. filter
  filter: function () {
    var disponibles = produits.filter(function (p) {
      return p.disponible === true;
    });
    var rupture = produits.filter(function (p) {
      return p.stock === 0;
    });

    var lignesDispo = "";
    disponibles.forEach(function (p) {
      lignesDispo += p.id + " - " + p.nom + "<br>";
    });

    var lignesRupture = "";
    rupture.forEach(function (p) {
      lignesRupture += p.id + " - " + p.nom + "<br>";
    });

    afficher(
      "3. Disponibles / Rupture de stock",
      "filter",
      "<strong>Disponibles :</strong><br>" + lignesDispo +
      "<br><strong>En rupture :</strong><br>" + (lignesRupture || "Aucune rupture")
    );
  },

  // 4. reduce
  reduce: function () {
    var valeurTotale = produits.reduce(function (acc, p) {
      return acc + (p.prix * p.stock);
    }, 0);
    afficher("4. Valeur totale du stock", "reduce", valeurTotale + " FCFA");
  },

  // 5. some / every
  someEvery: function () {
    var auMoinsUneRupture = produits.some(function (p) {
      return p.stock === 0;
    });
    var tousDisponibles = produits.every(function (p) {
      return p.disponible === true;
    });
    afficher(
      "5. Vérifications",
      "some / every",
      "<strong>some</strong> — Au moins un produit en rupture ? " + auMoinsUneRupture +
      "<br><br><strong>every</strong> — Tous les produits sont disponibles ? " + tousDisponibles
    );
  },

  // 6. sort
  sort: function () {
    var parPrix = [...produits].sort(function (a, b) {
      return a.prix - b.prix;
    });
    var lignes = "";
    parPrix.forEach(function (p) {
      lignes += p.nom + " - " + p.prix + " FCFA<br>";
    });
    afficher("6. Produits triés par prix croissant", "sort", lignes);
  },

  // 7. find — INTERACTIF
  find: function () {
    var ids = produits.map(function (p) { return p.id; }).join(", ");
    document.getElementById("main-content").innerHTML =
      "<h2>7. Chercher un produit par ID</h2>" +
      "<p><strong>Méthode :</strong> <code>find</code></p><hr>" +
      "<p>IDs disponibles : " + ids + "</p>" +
      "<input type='number' id='find-id' placeholder='Entrer un ID' min='1' />" +
      " <button onclick='doFind()'>Chercher</button>" +
      "<div id='find-result' style='margin-top:12px'></div>";
  },

  // 8. findIndex — INTERACTIF
  findIndex: function () {
    var noms = produits.map(function (p) { return p.nom; }).join(", ");
    document.getElementById("main-content").innerHTML =
      "<h2>8. Trouver la position d'un produit</h2>" +
      "<p><strong>Méthode :</strong> <code>findIndex</code></p><hr>" +
      "<p>Noms disponibles : " + noms + "</p>" +
      "<input type='text' id='fi-nom' placeholder='Entrer un nom' />" +
      " <button onclick='doFindIndex()'>Trouver</button>" +
      "<div id='fi-result' style='margin-top:12px'></div>";
  },

  // 9. push — INTERACTIF
  push: function () {
    var nextId = produits.length ? Math.max(...produits.map(function (p) { return p.id; })) + 1 : 1;
    document.getElementById("main-content").innerHTML =
      "<h2>9. Ajouter un produit</h2>" +
      "<p><strong>Méthode :</strong> <code>push</code></p><hr>" +
      "ID : <input type='number' id='p-id' value='" + nextId + "' min='1' /><br><br>" +
      "Nom : <input type='text' id='p-nom' placeholder='ex : Sucre' /><br><br>" +
      "Catégorie : <select id='p-cat'><option>Alimentaire</option><option>Hygiene</option></select><br><br>" +
      "Prix (FCFA) : <input type='number' id='p-prix' placeholder='ex : 800' min='0' /><br><br>" +
      "Stock : <input type='number' id='p-stock' placeholder='ex : 15' min='0' /><br><br>" +
      "Disponible : <select id='p-dispo'><option value='true'>true</option><option value='false'>false</option></select><br><br>" +
      "<button onclick='doPush()'>➕ Ajouter</button>" +
      "<div id='push-result' style='margin-top:12px'></div>";
  },

  // 10. splice — INTERACTIF
  splice: function () {
    var ids = produits.map(function (p) { return p.id; }).join(", ");
    var lignes = "";
    produits.forEach(function (p) {
      lignes += p.id + " - " + p.nom + " - " + p.prix + " FCFA - Stock : " + p.stock + "<br>";
    });
    document.getElementById("main-content").innerHTML =
      "<h2>10. Supprimer un produit</h2>" +
      "<p><strong>Méthode :</strong> <code>splice</code></p><hr>" +
      "<p>IDs disponibles : " + ids + "</p>" +
      "<input type='number' id='sp-id' placeholder='ID à supprimer' min='1' />" +
      " <button onclick='doSplice()'>🗑️ Supprimer</button>" +
      "<div id='splice-result' style='margin-top:12px'></div>" +
      "<hr><p>" + lignes + "</p>";
  }

};

// =============================================
//  ACTIONS INTERACTIVES
// =============================================

function doFind() {
  var val  = parseInt(document.getElementById("find-id").value);
  var zone = document.getElementById("find-result");

  if (isNaN(val)) {
    zone.innerHTML = "<p>⚠️ Veuillez entrer un ID valide.</p>";
    return;
  }

  var p = produits.find(function (p) { return p.id === val; });

  if (!p) {
    zone.innerHTML = "<p>❌ Aucun produit avec l'id " + val + ".</p>";
  } else {
    zone.innerHTML =
      "<p>✅ Produit trouvé !</p>" +
      "<p>" +
      "id : " + p.id + "<br>" +
      "nom : " + p.nom + "<br>" +
      "catégorie : " + p.categorie + "<br>" +
      "prix : " + p.prix + " FCFA<br>" +
      "stock : " + p.stock + "<br>" +
      "disponible : " + p.disponible +
      "</p>";
  }
}

function doFindIndex() {
  var val  = document.getElementById("fi-nom").value.trim();
  var zone = document.getElementById("fi-result");

  if (!val) {
    zone.innerHTML = "<p>⚠️ Veuillez entrer un nom.</p>";
    return;
  }

  var idx = produits.findIndex(function (p) {
    return p.nom.toLowerCase() === val.toLowerCase();
  });

  if (idx === -1) {
    zone.innerHTML = "<p>❌ Aucun produit nommé \"" + val + "\". Index retourné : -1</p>";
  } else {
    zone.innerHTML = "<p>✅ \"" + produits[idx].nom + "\" est à l'index <strong>" + idx + "</strong> du tableau.</p>";
  }
}

function doPush() {
  var id    = parseInt(document.getElementById("p-id").value);
  var nom   = document.getElementById("p-nom").value.trim();
  var cat   = document.getElementById("p-cat").value;
  var prix  = parseInt(document.getElementById("p-prix").value);
  var stock = parseInt(document.getElementById("p-stock").value);
  var dispo = document.getElementById("p-dispo").value === "true";
  var zone  = document.getElementById("push-result");

  if (!nom || isNaN(prix) || isNaN(stock) || isNaN(id)) {
    zone.innerHTML = "<p>⚠️ Tous les champs sont obligatoires.</p>";
    return;
  }
  if (produits.find(function (p) { return p.id === id; })) {
    zone.innerHTML = "<p>⚠️ L'ID " + id + " existe déjà.</p>";
    return;
  }

  produits.push({ id: id, nom: nom, categorie: cat, prix: prix, stock: stock, disponible: dispo });
  zone.innerHTML = "<p>✅ \"" + nom + "\" ajouté. Nombre de produits : " + produits.length + "</p>";

  setTimeout(function () { show("push", currentBtn); }, 700);
}

function doSplice() {
  var val  = parseInt(document.getElementById("sp-id").value);
  var zone = document.getElementById("splice-result");

  if (isNaN(val)) {
    zone.innerHTML = "<p>⚠️ Veuillez entrer un ID valide.</p>";
    return;
  }

  var idx = produits.findIndex(function (p) { return p.id === val; });

  if (idx === -1) {
    zone.innerHTML = "<p>❌ Aucun produit avec l'id " + val + ".</p>";
    return;
  }

  var supprime = produits.splice(idx, 1)[0];
  zone.innerHTML = "<p>✅ \"" + supprime.nom + "\" supprimé. Produits restants : " + produits.length + "</p>";

  setTimeout(function () { show("splice", currentBtn); }, 500);
}

// =============================================
//  SECTION PAR DÉFAUT AU CHARGEMENT
// =============================================

show("forEach", document.querySelector(".nav-item.active"));